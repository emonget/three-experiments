/* eslint-disable */
import {XG} from "./XG.mod";
console.log("XG.split.utils");
export {};

XG.DebugUtils = {},
XG.DebugUtils.parseTranslatedShaderErrorLog = function(e) {
    for (var t, r, a, i, o, n = /\((\d+),(\d+)-(\d+)\): (.*)/g, s = {}; t = n.exec(e); )
        t.length < 5 || (r = t[1],
        a = t[2] - 1,
        i = t[3] - 1,
        o = t[4],
        void 0 === s[r] ? s[r] = {
            start: a,
            end: i,
            lineText: o
        } : s[r].text += ", " + o);
    return s
},
XG.DebugUtils.parseGLSLShaderErrorLog = function(e) {
    for (var t, r, a, i, o, n = e.split("\n").join("").split("WARNING").join("\nWARNING"), s = /(ERROR|WARNING): (\d+):(\d+): (.*)/g, l = {}; t = s.exec(n); )
        t.length < 4 || (o = t[1],
        r = t[2],
        a = t[3],
        i = t[4],
        void 0 === l[a] ? l[a] = {
            fileNum: r,
            lineText: i,
            type: o
        } : l[a].text += ", " + i);
    return l
},
XG.DebugUtils.printHighlightedLine = function(e, t, r, a, i) {
    var o = "%c" + i.substring(0, 1).toUpperCase() + i.substring(1) + "\n"
      , n = "%c" + a + ":"
      , s = "%c" + e.substring(0, t)
      , l = "%c" + e.substring(t, r + 1)
      , h = "%c" + e.substring(r + 1);
    console.warn(o + n + s + l + h, "color:saddlebrown", "color:gray", "color:gray", "color:goldenrod", "color:gray")
},
XG.DebugUtils.prettyPrintTranslatedShaderErrors = function(e, t) {
    for (var r = e.split("\n"), a = 0, i = r.length; i > a; a++) {
        var o = r[a]
          , n = a + 1;
        t[n] && XG.DebugUtils.printHighlightedLine(o, t[n].start, t[n].end, n, t[n].lineText)
    }
},
XG.DebugUtils.prettyPrintShaderErrors = function(e, t) {
    for (var r = [], a = e.split("\n"), i = 0, o = a.length; o > i; i++) {
        var n = i + 1
          , s = n + ": " + a[i];
        if (t[n]) {
            r.length > 0 && (console.log(r.join("\n")),
            r = []);
            var l = t[n].lineText
              , h = t[n].type;
            "ERROR" === h ? console.error("ERROR: " + l + "\n" + s) : console.warn("WARNING: " + l + "\n" + s)
        }
    }
    console.log(r.join("\n"))
},
XG.DebugUtils.addLineNumbers = function(e) {
    for (var t = e.split("\n"), r = 0, a = t.length; a > r; r++)
        t[r] = r + 1 + ": " + t[r];
    return t.join("\n")
},
XG.DebugUtils.translateGLErrorCode = function(e) {
    switch (e) {
    case 0:
        return "NO_ERROR";
    case 1280:
        return "INVALID_ENUM";
    case 1281:
        return "INVALID_VALUE";
    case 1282:
        return "INVALID_OPERATION";
    case 1283:
        return "STACK_OVERFLOW";
    case 1284:
        return "STACK_UNDERFLOW";
    case 1285:
        return "OUT_OF_MEMORY";
    case 1286:
        return "INVALID_FRAMEBUFFER_OPERATION"
    }
    return "UNKNOWN_ERROR [" + e + "]"
},
XG.ImageUtils = {
    crossOrigin: "anonymous"
},
XG.ImageUtils.loadTexture = function(e, t, r) {
    var a = new Image
      , i = new XG.Texture(a);
    return a.onload = function() {
        i.image = a,
        i.needsUpdate = !0,
        t && t(i)
    }
    ,
    r && (a.onerror = r),
    a.crossOrigin = this.crossOrigin,
    a.src = e,
    i.sourceFile = e,
    i
},
XG.ImageUtils.loadMultipleCRNTexturesFromPack = function(e, t, r) {
    for (var a = !1, i = (Date.now(),
    []), o = [], n = 0, s = e.length; s > n; n++) {
        var l = e[n]
          , h = l[0]
          , d = l[1]
          , u = l[2];
        i.push([d, u]),
        o.push(h)
    }
    if (a)
        ;
    else
        var c = new Worker("js/crunch/CrunchWorker.js");
    c.onmessage = function(e) {
        for (var t = e.data.textureData, a = 0, i = t.length; i > a; a++) {
            var n = t[a]
              , s = o[a];
            s.format = n.format,
            s.mipmaps = n.mipmaps,
            s.image.width = n.width,
            s.image.height = n.height,
            s.generateMipmaps = !1,
            s.needsUpdate = !0
        }
        Date.now();
        r && r()
    }
    ,
    c.postMessage({
        buffer: t,
        offsets: i
    }, [t])
},
XG.ImageUtils.loadCRNTextureFromPack = function(e, t, r, a, i) {
    var o = !0
      , n = XG.ImageUtils.parseCRN(t, o, r, a);
    return e.format = n.format,
    e.mipmaps = n.mipmaps,
    e.image.width = n.width,
    e.image.height = n.height,
    e.generateMipmaps = !1,
    e.needsUpdate = !0,
    i && i(e),
    e
},
XG.ImageUtils.loadCompressedTextureFromPack = function(e, t, r, a) {
    var i = !0
      , o = XG.ImageUtils.parseDDS(t, i, r);
    return e.format = o.format,
    e.mipmaps = o.mipmaps,
    e.image.width = o.width,
    e.image.height = o.height,
    e.generateMipmaps = !1,
    e.needsUpdate = !0,
    a && a(e),
    e
},
XG.ImageUtils.loadCompressedTexture = function(e, t, r) {
    var a = new XG.CompressedTexture
      , i = new XMLHttpRequest;
    return i.onload = function() {
        var e = i.response
          , r = !0
          , o = 0
          , n = XG.ImageUtils.parseDDS(e, r, o);
        a.format = n.format,
        a.mipmaps = n.mipmaps,
        a.image.width = n.width,
        a.image.height = n.height,
        a.generateMipmaps = !1,
        a.needsUpdate = !0,
        t && t(a)
    }
    ,
    i.onerror = r,
    i.open("GET", e, !0),
    i.responseType = "arraybuffer",
    i.send(null),
    a
},
XG.ImageUtils.loadPVRTexture = function(e, t, r) {
    var a = new XG.CompressedTexture
      , i = new XMLHttpRequest;
    return i.onload = function() {
        var e = i.response
          , r = !0
          , o = 0
          , n = XG.ImageUtils.parsePVR(e, r, o);
        a.format = n.format,
        a.mipmaps = n.mipmaps,
        a.image.width = n.width,
        a.image.height = n.height,
        a.generateMipmaps = !1,
        a.needsUpdate = !0,
        t && t(a)
    }
    ,
    i.onerror = r,
    i.open("GET", e, !0),
    i.responseType = "arraybuffer",
    i.send(null),
    a
},
XG.ImageUtils.loadATCTexture = function() {},
XG.ImageUtils.loadETCTexture = function() {},
XG.ImageUtils.loadCRNTexture = function(e, t, r) {
    var a = new XG.CompressedTexture
      , i = new XMLHttpRequest;
    return i.onload = function() {
        var e = i.response
          , r = !0
          , o = XG.ImageUtils.parseCRN(e, r, 0);
        a.format = o.format,
        a.mipmaps = o.mipmaps,
        a.image.width = o.width,
        a.image.height = o.height,
        a.generateMipmaps = !1,
        a.needsUpdate = !0,
        t && t(a)
    }
    ,
    i.onerror = r,
    i.open("GET", e, !0),
    i.responseType = "arraybuffer",
    i.send(null),
    a
},
XG.ImageUtils.loadTextureCube = function(e, t, r) {
    var a = [];
    a.loadCount = 0;
    var i = new XG.Texture;
    i.image = a,
    i.flipY = !1;
    for (var o = 0, n = e.length; n > o; ++o) {
        var s = new Image;
        a[o] = s,
        s.onload = function() {
            a.loadCount += 1,
            6 === a.loadCount && (i.needsUpdate = !0,
            i.mipmapCount = 0,
            t && t(i))
        }
        ,
        s.onerror = r,
        s.crossOrigin = this.crossOrigin,
        s.src = e[o]
    }
    return i
},
XG.ImageUtils.loadCompressedTextureCube = function(e, t, r) {
    var a = [];
    a.loadCount = 0;
    var i = new XG.CompressedTexture;
    i.image = a,
    i.flipY = !1,
    i.generateMipmaps = !1;
    var o = function(e, r) {
        return function() {
            var o = e.response
              , n = !0
              , s = 0
              , l = XG.ImageUtils.parseDDS(o, n, s);
            r.format = l.format,
            r.mipmaps = l.mipmaps,
            r.width = l.width,
            r.height = l.height,
            a.loadCount += 1,
            6 === a.loadCount && (i.format = l.format,
            i.mipmapCount = l.mipmapCount,
            i.needsUpdate = !0,
            t && t(i))
        }
    };
    if (e instanceof Array)
        for (var n = 0, s = e.length; s > n; ++n) {
            var l = {};
            a[n] = l;
            var h = new XMLHttpRequest;
            h.onload = o(h, l),
            h.onerror = r;
            var d = e[n];
            h.open("GET", d, !0),
            h.responseType = "arraybuffer",
            h.send(null)
        }
    else {
        var d = e
          , h = new XMLHttpRequest;
        h.onload = function() {
            var e = h.response
              , r = !0
              , o = 0
              , n = XG.ImageUtils.parseDDS(e, r, o);
            if (n.isCubemap) {
                for (var s = n.mipmaps.length / n.mipmapCount, l = 0; s > l; l++) {
                    a[l] = {
                        mipmaps: []
                    };
                    for (var d = 0; d < n.mipmapCount; d++)
                        a[l].mipmaps.push(n.mipmaps[l * n.mipmapCount + d]),
                        a[l].format = n.format,
                        a[l].width = n.width,
                        a[l].height = n.height
                }
                i.format = n.format,
                i.mipmapCount = n.mipmapCount,
                i.needsUpdate = !0,
                t && t(i)
            }
        }
        ,
        h.onerror = r,
        h.open("GET", d, !0),
        h.responseType = "arraybuffer",
        h.send(null)
    }
    return i
},
XG.ImageUtils.loadCRNTextureCube = function(e, t, r) {
    var a = [];
    a.loadCount = 0;
    var i = new XG.CompressedTexture;
    i.image = a,
    i.flipY = !1,
    i.generateMipmaps = !1;
    var o = function(e, r) {
        return function() {
            var o = e.response
              , n = !0
              , s = 0
              , l = XG.ImageUtils.parseCRN(o, n, s);
            r.format = l.format,
            r.mipmaps = l.mipmaps,
            r.width = l.width,
            r.height = l.height,
            a.loadCount += 1,
            6 === a.loadCount && (i.format = l.format,
            i.mipmapCount = l.mipmapCount,
            i.needsUpdate = !0,
            t && t(i))
        }
    };
    if (e instanceof Array)
        for (var n = 0, s = e.length; s > n; ++n) {
            var l = {};
            a[n] = l;
            var h = new XMLHttpRequest;
            h.onload = o(h, l),
            h.onerror = r;
            var d = e[n];
            h.open("GET", d, !0),
            h.responseType = "arraybuffer",
            h.send(null)
        }
    else
        console.warn("Loading cubemap from cube CRN file not implemented!");
    return i
},
XG.ImageUtils.textureLevelSize = function(e, t, r) {
    switch (e) {
    case XG.RGB_S3TC_DXT1_Format:
    case XG.RGB_ATC_Format:
    case XG.RGB_ETC1_Format:
        return (t + 3 >> 2) * (r + 3 >> 2) * 8;
    case XG.RGBA_S3TC_DXT3_Format:
    case XG.RGBA_S3TC_DXT5_Format:
    case XG.RGBA_ATC_EXPLICIT_ALPHA_Format:
    case XG.RGBA_ATC_INTERPOLATED_ALPHA_Format:
        return (t + 3 >> 2) * (r + 3 >> 2) * 16;
    case XG.RGB_PVRTC_4BPPV1_Format:
    case XG.RGBA_PVRTC_4BPPV1_Format:
        return Math.floor((Math.max(t, 8) * Math.max(r, 8) * 4 + 7) / 8);
    case XG.RGB_PVRTC_2BPPV1_Format:
    case XG.RGBA_PVRTC_2BPPV1_Format:
        return Math.floor((Math.max(t, 16) * Math.max(r, 8) * 2 + 7) / 8);
    default:
        return 0
    }
},
XG.ImageUtils.parsePVR = function(e, t, r) {
    void 0 === r && (r = 0);
    var a = {
        mipmaps: [],
        width: 0,
        height: 0,
        format: null,
        mipmapCount: 1
    }
      , i = 0
      , o = 1
      , n = 2
      , s = 3
      , l = 6
      , h = 7
      , d = 9
      , u = 5
      , c = 13
      , f = 55727696
      , p = 0
      , m = 2
      , v = 6
      , g = 7
      , S = 11
      , x = 12
      , G = new Int32Array(e,0,c);
    G[p] !== f && console.error("ImageUtils.parsePVR(): Invalid magic number in PVR header");
    var M, y = G[m];
    switch (y) {
    case i:
        M = XG.RGB_PVRTC_2BPPV1_Format;
        break;
    case o:
        M = XG.RGBA_PVRTC_2BPPV1_Format;
        break;
    case n:
        M = XG.RGB_PVRTC_4BPPV1_Format;
        break;
    case s:
        M = XG.RGBA_PVRTC_4BPPV1_Format;
        break;
    case l:
        M = XG.RGB_ETC1_Format;
        break;
    case h:
        M = XG.RGB_S3TC_DXT1_Format;
        break;
    case d:
        M = XG.RGBA_S3TC_DXT3_Format;
        break;
    case u:
        M = XG.RGBA_S3TC_DXT5_Format;
        break;
    default:
        console.error("Unsupported PVR format: " + y)
    }
    a.format = M;
    for (var w = G[g], D = G[v], X = G[S], C = G[x] + 52, A = new Uint8Array(e,C), _ = 0, T = 4, b = 0; X > b; ++b) {
        var P = XG.ImageUtils.textureLevelSize(M, w, D)
          , L = new Uint8Array(A.buffer,A.byteOffset + _,P)
          , E = {
            data: L,
            width: w,
            height: D,
            unpackAlignment: T
        };
        a.mipmaps.push(E),
        w >>= 1,
        D >>= 1,
        _ += P
    }
    return a
},
XG.ImageUtils.parseDDS = function(e, t, r) {
    function a(e) {
        return e.charCodeAt(0) + (e.charCodeAt(1) << 8) + (e.charCodeAt(2) << 16) + (e.charCodeAt(3) << 24)
    }
    function i(e) {
        return String.fromCharCode(255 & e, e >> 8 & 255, e >> 16 & 255, e >> 24 & 255)
    }
    void 0 === r && (r = 0);
    var o = {
        mipmaps: [],
        width: 0,
        height: 0,
        format: null,
        mipmapCount: 1
    }
      , n = 542327876
      , s = 131072
      , l = 512
      , h = 4
      , d = 64
      , u = 64
      , c = 65
      , f = a("DXT1")
      , p = a("DXT3")
      , m = a("DXT5")
      , v = 31
      , g = 0
      , S = 1
      , x = 2
      , G = 3
      , M = 4
      , y = 7
      , w = 20
      , D = 21
      , X = 28
      , C = new Uint32Array(e,r,v);
    if (C[g] !== n)
        return console.error("ImageUtils.parseDDS(): Invalid magic number in DDS header"),
        o;
    if (!C[w] & h)
        return console.error("ImageUtils.parseDDS(): Unsupported format, must contain a FourCC code"),
        o;
    var A = !0
      , _ = 0
      , T = C[D];
    switch (T) {
    case f:
        _ = 8,
        o.format = XG.RGB_S3TC_DXT1_Format;
        break;
    case p:
        _ = 16,
        o.format = XG.RGBA_S3TC_DXT3_Format;
        break;
    case m:
        _ = 16,
        o.format = XG.RGBA_S3TC_DXT5_Format;
        break;
    default:
        if (!(C[w] & d))
            return console.error("ImageUtils.parseDDS(): Unsupported FourCC code: ", T, i(T)),
            o;
        if (C[20] === c)
            o.format = XG.RGBAFormat,
            A = !1;
        else {
            if (C[20] !== u)
                return console.error("ImageUtils.parseDDS(): Unsupported uncompressed format"),
                o;
            o.format = XG.RGBFormat,
            A = !1
        }
    }
    o.mipmapCount = 1,
    C[x] & s && t !== !1 && (o.mipmapCount = Math.max(1, C[y])),
    o.isCubemap = C[X] & l ? !0 : !1,
    o.width = C[M],
    o.height = C[G];
    for (var b, P, L, E = r + C[S] + 4, F = o.width, R = o.height, U = o.isCubemap ? 6 : 1, N = 0; U > N; N++) {
        for (var I = 0; I < o.mipmapCount; I++) {
            var B = 4;
            if (b = A ? Math.max(4, F) / 4 * Math.max(4, R) / 4 * _ : F * R * 4,
            P = new Uint8Array(e,E,b),
            A)
                L = P;
            else if (o.format === XG.RGBAFormat) {
                L = P;
                for (var O = 0; b > O; O += 4) {
                    var k = L[O];
                    L[O] = L[O + 2],
                    L[O + 2] = k
                }
            } else if (o.format === XG.RGBFormat) {
                L = new Uint8Array(F * R * 3),
                L.length % 16 !== 0 && (B = 1);
                for (var V = 0, O = 0; b > O; O += 4) {
                    var H = P[O]
                      , z = P[O + 1]
                      , W = P[O + 2];
                    L[V++] = W,
                    L[V++] = z,
                    L[V++] = H
                }
            }
            var j = {
                data: L,
                width: F,
                height: R,
                unpackAlignment: B
            };
            o.mipmaps.push(j),
            E += b,
            F = Math.max(.5 * F, 1),
            R = Math.max(.5 * R, 1)
        }
        F = o.width,
        R = o.height
    }
    return o
},
XG.ImageUtils.parseCRN = function(e, t, r, a) {
    void 0 === r && (r = 0),
    void 0 === a && (a = e.byteLength);
    var i = {
        mipmaps: [],
        width: 0,
        height: 0,
        format: null,
        mipmapCount: 1
    }
      , o = 0
      , n = 1
      , s = 2
      , l = function(e, t, r) {
        t.set(e, r)
    }
      , h = new Uint8Array(e,r,a)
      , d = a
      , u = Module._malloc(d);
    l(h, Module.HEAPU8, u, d);
    var c, f = Module._crn_get_dxt_format(u, d);
    switch (f) {
    case o:
        c = XG.RGB_S3TC_DXT1_Format;
        break;
    case n:
        c = XG.RGBA_S3TC_DXT3_Format;
        break;
    case s:
        c = XG.RGBA_S3TC_DXT5_Format;
        break;
    default:
        return console.error("ImageUtils.parseCRN(): Unsupported image format"),
        0
    }
    var p = Module._crn_get_width(u, d)
      , m = Module._crn_get_height(u, d)
      , v = Module._crn_get_levels(u, d);
    i.format = c,
    i.width = p,
    i.height = m,
    i.mipmapCount = v;
    for (var g = 4, S = Module._crn_get_uncompressed_size(u, d, 0), x = Module._malloc(S), G = 0; v > G; ++G) {
        G && (S = Module._crn_get_uncompressed_size(u, d, G)),
        Module._crn_decompress(u, d, x, S, G);
        var M = Module.HEAPU8.buffer.slice(x, x + S)
          , y = new Uint8Array(M)
          , w = {
            data: y,
            width: p,
            height: m,
            unpackAlignment: g
        };
        i.mipmaps.push(w),
        p = Math.max(.5 * p, 1),
        m = Math.max(.5 * m, 1)
    }
    return Module._free(u),
    Module._free(x),
    i
},
XG.ImageUtils.getNormalMap = function(e, t) {
    var r = function(e, t) {
        return [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]]
    }
      , a = function(e, t) {
        return [e[0] - t[0], e[1] - t[1], e[2] - t[2]]
    }
      , i = function(e) {
        var t = Math.sqrt(e[0] * e[0] + e[1] * e[1] + e[2] * e[2]);
        return [e[0] / t, e[1] / t, e[2] / t]
    };
    t = 1 | t;
    var o = e.width
      , n = e.height
      , s = document.createElement("canvas");
    s.width = o,
    s.height = n;
    var l = s.getContext("2d");
    l.drawImage(e, 0, 0);
    for (var h = l.getImageData(0, 0, o, n).data, d = l.createImageData(o, n), u = d.data, c = 0; o > c; c++)
        for (var f = 0; n > f; f++) {
            var p = 0 > f - 1 ? 0 : f - 1
              , m = f + 1 > n - 1 ? n - 1 : f + 1
              , v = 0 > c - 1 ? 0 : c - 1
              , g = c + 1 > o - 1 ? o - 1 : c + 1
              , S = []
              , x = [0, 0, h[4 * (f * o + c)] / 255 * t];
            S.push([-1, 0, h[4 * (f * o + v)] / 255 * t]),
            S.push([-1, -1, h[4 * (p * o + v)] / 255 * t]),
            S.push([0, -1, h[4 * (p * o + c)] / 255 * t]),
            S.push([1, -1, h[4 * (p * o + g)] / 255 * t]),
            S.push([1, 0, h[4 * (f * o + g)] / 255 * t]),
            S.push([1, 1, h[4 * (m * o + g)] / 255 * t]),
            S.push([0, 1, h[4 * (m * o + c)] / 255 * t]),
            S.push([-1, 1, h[4 * (m * o + v)] / 255 * t]);
            for (var G = [], M = S.length, y = 0; M > y; y++) {
                var w = S[y]
                  , D = S[(y + 1) % M];
                w = a(w, x),
                D = a(D, x),
                G.push(i(r(w, D)))
            }
            for (var X = [0, 0, 0], y = 0; y < G.length; y++)
                X[0] += G[y][0],
                X[1] += G[y][1],
                X[2] += G[y][2];
            X[0] /= G.length,
            X[1] /= G.length,
            X[2] /= G.length;
            var C = 4 * (f * o + c);
            u[C] = (X[0] + 1) / 2 * 255 | 0,
            u[C + 1] = (X[1] + 1) / 2 * 255 | 0,
            u[C + 2] = 255 * X[2] | 0,
            u[C + 3] = 255
        }
    return l.putImageData(d, 0, 0),
    s
},
XG.ImageUtils.generateDataTexture = function(e, t, r) {
    for (var a = e * t, i = new Uint8Array(3 * a), o = Math.floor(255 * r.r), n = Math.floor(255 * r.g), s = Math.floor(255 * r.b), l = 0; a > l; l++)
        i[3 * l] = o,
        i[3 * l + 1] = n,
        i[3 * l + 2] = s;
    var h = new XG.DataTexture(i,e,t,XG.RGBFormat);
    return h.needsUpdate = !0,
    h
},
XG.ImageUtils.generateNoiseTexture = function(e, t) {
    for (var r = e * t, a = new Uint8Array(3 * r), i = 0; r > i; i++)
        a[3 * i] = Math.floor(255 * Math.random()),
        a[3 * i + 1] = Math.floor(255 * Math.random()),
        a[3 * i + 2] = Math.floor(255 * Math.random());
    var o = new XG.DataTexture(a,e,t,XG.RGBFormat);
    return o.needsUpdate = !0,
    o
},
XG.ImageUtils.generateDummyCompressedTexture = function(e) {
    var t = [542327876, 124, 659463, 4, 4, 8, 0, 3, 1347242311, 1396982829, 131585, 0, 0, 0, 0, 0, 0, 0, 0, 32, 4, 827611204, 24, 16711680, 65280, 255, 0, 4198408, 0, 0, 0, 0, 38066, 2863311530, 38066, 2863311530, 38066, 2863311530]
      , r = new Uint32Array(t)
      , a = !0
      , i = 0
      , o = XG.ImageUtils.parseDDS(r.buffer, a, i);
    e.format = o.format,
    e.mipmaps = o.mipmaps,
    e.image.width = o.width,
    e.image.height = o.height,
    e.generateMipmaps = !1,
    e.needsUpdate = !0
},
XG.ImageUtils.generateMipTexture = function(e, t) {
    function r(e, t, r) {
        for (var a = e * t, i = new Uint8Array(a), o = 16 * r, n = 0; a > n; n++)
            i[n] = o;
        var s = {
            width: e,
            height: t,
            data: i
        };
        return s
    }
    XG.Math.isPowerOfTwo(e) && XG.Math.isPowerOfTwo(t) || console.error("XG.ImageUtils.generateMipTexture: dimensions [", e, "x", t, "] are not power of two.");
    for (var a = Math.log(Math.max(e, t)) / Math.LN2, i = e, o = t, n = [], s = 0; a >= s; s++)
        n[s] = r(i, o, s),
        i = Math.max(Math.ceil(.5 * i), 1),
        o = Math.max(Math.ceil(.5 * o), 1);
    var l = n[0]
      , h = new XG.DataTexture(l.data,e,t,XG.LuminanceFormat);
    return h.mipmaps = n,
    h.unpackAlignment = 1,
    h.needsUpdate = !0,
    h
};