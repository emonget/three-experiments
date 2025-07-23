/* eslint-disable */
import * as THREE from "three"
import { XG } from "./XG.mod";
console.log("XG.split.loaders")
export { };

function addListeners(e, t) {
    for (var r in t)
        e.addEventListener(r, t[r])
}
function getHttpRequest(e, t, r) {
    var a = {
        load: function (e) {
            t(i, e)
        },
        progress: function (e) {
            r(i, e)
        }
    }
        , i = new XMLHttpRequest;
    addListeners(i, a),
        i.open("GET", e, !0),
        i.send(null)
}
function getJsonRequest(e, t) {
    getHttpRequest(e, function (e) {
        t(JSON.parse(e.responseText))
    }, function () { })
}

XG.Loader = function (e) {
    this.showStatus = e,
        this.statusDomElement = e ? XG.Loader.prototype.addStatusElement() : null,
        this.onLoadStart = function () { }
        ,
        this.onLoadProgress = function () { }
        ,
        this.onLoadComplete = function () { }
        ,
        this.textureMap = {}
}
    ,
    XG.Loader.prototype = {
        constructor: XG.Loader,
        crossOrigin: "anonymous",
        addStatusElement: function () {
            var e = document.createElement("div");
            return e.style.position = "absolute",
                e.style.right = "0px",
                e.style.top = "0px",
                e.style.fontSize = "0.8em",
                e.style.textAlign = "left",
                e.style.background = "rgba(0,0,0,0.25)",
                e.style.color = "#fff",
                e.style.width = "120px",
                e.style.padding = "0.5em 0.5em 0.5em 0.5em",
                e.style.zIndex = 1e3,
                e.innerHTML = "Loading ...",
                e
        },
        updateProgress: function (e) {
            var t = "Loaded ";
            t += e.total ? (100 * e.loaded / e.total).toFixed(0) + "%" : (e.loaded / 1e3).toFixed(2) + " KB",
                this.statusDomElement.innerHTML = t
        },
        extractUrlBase: function (e) {
            var t = e.split("/");
            return t.pop(),
                (t.length < 1 ? "." : t.join("/")) + "/"
        },
        initMaterials: function (e, t) {
            for (var r = [], a = 0; a < e.length; ++a)
                r[a] = this.createMaterial(e[a], t);
            return r
        },
        needsTangents: function (e) {
            for (var t = 0, r = e.length; r > t; t++) {
                var a = e[t];
                if (a instanceof XG.ShaderMaterial)
                    return !0
            }
            return !1
        },
        createMaterial: function (matDef, t, r) {
            function a(e) {
                var t = Math.log(e) / Math.LN2;
                return Math.floor(t) == t
            }
            function i(e) {
                var t = Math.log(e) / Math.LN2;
                return Math.pow(2, Math.round(t))
            }
            function o(e, t) {
                var r = new Image;
                r.onload = function () {
                    if (a(this.width) && a(this.height))
                        e.image = this;
                    else {
                        var t = i(this.width)
                            , r = i(this.height)
                            , o = document.createElement("canvas");
                        o.width = t,
                            o.height = r,
                            o.getContext("2d").drawImage(this, 0, 0, t, r),
                            e.image = o
                    }
                    e.needsUpdate = !0
                }
                    ,
                    r.crossOrigin = d.crossOrigin,
                    r.src = t
            }
            function n(e, t) {
                return "/" === e[e.length - 1] ? e + t : e + "/" + t
            }
            function s(e, t, r, a, i) {
                var o = e;
                return t && (o += "_R[" + t[0] + "_" + t[1] + "]"),
                    r && (o += "_O[" + r[0] + "_" + r[1] + "]"),
                    a && (o += "_W[" + a[0] + "_" + a[1] + "]"),
                    i && (o += "_A[" + i + "]"),
                    o
            }
            function prefillTex(texObj, texMapType, texFile, texRepeat, texOffset, texWrap, texAnisotropy) {
                var f, p = n(t, texFile), m = s(p, texRepeat, texOffset, texWrap, texAnisotropy);
                if (void 0 === d.textureMap[m]) {
                    const isDds = texFile.toLowerCase().endsWith(".dds");
                    const isCrn = texFile.toLowerCase().endsWith(".crn");
                    var tex;
                    if (!isDds && !isCrn) {
                        tex = new XG.Texture;
                        o(tex, p);
                    } else if (r) {
                        tex = new XG.CompressedTexture;
                        f = tex;
                        XG.ImageUtils.generateDummyCompressedTexture(tex);
                    } else {
                        tex = isDds ? XG.ImageUtils.loadCompressedTexture(p) : XG.ImageUtils.loadCRNTexture(p)
                    };

                    tex.sourceFile = texFile;
                    texRepeat && (tex.repeat.set(texRepeat[0], texRepeat[1]),
                        1 !== texRepeat[0] && (tex.wrapS = XG.RepeatWrapping),
                        1 !== texRepeat[1] && (tex.wrapT = XG.RepeatWrapping)),
                        texOffset && tex.offset.set(texOffset[0], texOffset[1]);

                    if (texWrap) {
                        var x = {
                            repeat: XG.RepeatWrapping,
                            mirror: XG.MirroredRepeatWrapping
                        };
                        void 0 !== x[texWrap[0]] && (tex.wrapS = x[texWrap[0]]),
                            void 0 !== x[texWrap[1]] && (tex.wrapT = x[texWrap[1]])
                    }
                    texAnisotropy && (tex.anisotropy = texAnisotropy);
                    d.textureMap[m] = tex;
                }
                return texObj[texMapType] = d.textureMap[m],
                    f
            }
            function h(e) {
                return (255 * e[0] << 16) + (255 * e[1] << 8) + 255 * e[2]
            }
            var d = this;
            var matType = "PhongMaterial";
            var matTexsObj = {
                color: 15658734,
                opacity: 1,
                map: null,
                lightMap: null,
                normalMap: null,
                bumpMap: null
            };
            if (matDef.shading) {
                var f = matDef.shading.toLowerCase();
                "phong" === f ? matType = "PhongMaterial" : "basic" === f && (matType = "EmissiveMaterial")
            }
            void 0 !== matDef.blending && void 0 !== XG[matDef.blending] && (matTexsObj.blending = XG[matDef.blending]),
                (void 0 !== matDef.transparent || matDef.transparency < 1) && (matTexsObj.transparent = matDef.transparent),
                void 0 !== matDef.depthTest && (matTexsObj.depthTest = matDef.depthTest),
                void 0 !== matDef.depthWrite && (matTexsObj.depthWrite = matDef.depthWrite),
                void 0 !== matDef.visible && (matTexsObj.visible = matDef.visible),
                void 0 !== matDef.flipSided && (matTexsObj.side = XG.BackSide),
                void 0 !== matDef.doubleSided && (matTexsObj.side = XG.DoubleSide),
                void 0 !== matDef.vertexColors && (matTexsObj.vertexColors = matDef.vertexColors),
                void 0 !== matDef.skinning && (matTexsObj.skinning = matDef.skinning),
                void 0 !== matDef.wrapAround && (matTexsObj.wrapAround = matDef.wrapAround),
                void 0 !== matDef.wrapRGB && (matTexsObj.wrapRGB = new XG.Vector3(matDef.wrapRGB[0], matDef.wrapRGB[1], matDef.wrapRGB[2])),
                matDef.colorDiffuse ? matTexsObj.color = h(matDef.colorDiffuse) : matDef.DbgColor && (matTexsObj.color = matDef.DbgColor),
                matDef.colorSpecular && (matTexsObj.specular = h(matDef.colorSpecular)),
                matDef.colorAmbient && (matTexsObj.ambient = h(matDef.colorAmbient)),
                matDef.transparency && (matTexsObj.opacity = matDef.transparency),
                matDef.specularCoef && (matTexsObj.shininess = matDef.specularCoef);
            var p, texToLoadArr = [];
            matDef.mapDiffuse && t && (p = prefillTex(matTexsObj, "map", matDef.mapDiffuse, matDef.mapDiffuseRepeat, matDef.mapDiffuseOffset, matDef.mapDiffuseWrap, matDef.mapDiffuseAnisotropy),
                p && texToLoadArr.push([p, matDef.mapDiffuse])),
                matDef.mapLight && t && (p = prefillTex(matTexsObj, "lightMap", matDef.mapLight, matDef.mapLightRepeat, matDef.mapLightOffset, matDef.mapLightWrap, matDef.mapLightAnisotropy),
                    p && texToLoadArr.push([p, matDef.mapLight])),
                matDef.mapBump && t && (p = prefillTex(matTexsObj, "bumpMap", matDef.mapBump, matDef.mapBumpRepeat, matDef.mapBumpOffset, matDef.mapBumpWrap, matDef.mapBumpAnisotropy),
                    p && texToLoadArr.push([p, matDef.mapBump])),
                matDef.mapNormal && t && (p = prefillTex(matTexsObj, "normalMap", matDef.mapNormal, matDef.mapNormalRepeat, matDef.mapNormalOffset, matDef.mapNormalWrap, matDef.mapNormalAnisotropy),
                    p && texToLoadArr.push([p, matDef.mapNormal])),
                matDef.mapSpecular && t && (p = prefillTex(matTexsObj, "specularMap", matDef.mapSpecular, matDef.mapSpecularRepeat, matDef.mapSpecularOffset, matDef.mapSpecularWrap, matDef.mapSpecularAnisotropy),
                    p && texToLoadArr.push([p, matDef.mapSpecular])),
                matDef.mapGloss && t && (p = prefillTex(matTexsObj, "glossMap", matDef.mapGloss, matDef.mapGlossRepeat, matDef.mapGlossOffset, matDef.mapGlossWrap, matDef.mapGlossAnisotropy),
                    p && texToLoadArr.push([p, matDef.mapGloss])),
                matDef.mapNormalGloss && t && (p = prefillTex(matTexsObj, "normalGlossMap", matDef.mapNormalGloss, matDef.mapNormalGlossRepeat, matDef.mapNormalGlossOffset, matDef.mapNormalGlossWrap, matDef.mapNormalGlossAnisotropy),
                    p && texToLoadArr.push([p, matDef.mapNormalGloss])),
                matDef.mapBumpScale && (matTexsObj.bumpScale = matDef.mapBumpScale),
                matDef.mapNormalScale && (matTexsObj.normalScale = new XG.Vector2(matDef.mapNormalScale[0], matDef.mapNormalScale[1]));
            var material = new XG[matType](matTexsObj);
            return void 0 !== matDef.DbgName && (material.name = matDef.DbgName),
                material.properties = {
                    texturesToLoad: texToLoadArr
                },
                material
        }
    },
    XG.UTF8Loader = function () { }
    ,
    XG.UTF8Loader.prototype.load = function (e, t, r) {
        this.downloadModelJson(e, r, t)
    }
    ,
    XG.UTF8Loader.MaterialCreator = function (e, t) {
        this.materials = {},
            this.textureMap = {};
        for (var r in t)
            this.createMaterial(r, t[r], e)
    }
    ,
    XG.UTF8Loader.MaterialCreator.prototype.get = function (e) {
        return this.materials[e]
    }
    ,
    XG.UTF8Loader.MaterialCreator.prototype.createMaterial = function (e, t, r) {
        var a = this
            , i = function (e) {
                var t = r + e;
                if (void 0 === a.textureMap[t]) {
                    var i, o = e.toLowerCase().endsWith(".dds"), n = e.toLowerCase().endsWith(".crn");
                    i = o ? XG.ImageUtils.loadCompressedTexture(t) : n ? XG.ImageUtils.loadCRNTexture(t) : XG.ImageUtils.loadTexture(t),
                        a.textureMap[t] = i
                }
                return a.textureMap[t]
            }
            , o = {};
        for (var n in t) {
            var s = t[n];
            switch (n.toLowerCase()) {
                case "kd":
                    o.color = (new XG.Color).setRGB(s[0] / 255, s[1] / 255, s[2] / 255);
                    break;
                case "ka":
                    o.ambient = (new XG.Color).setRGB(s[0] / 255, s[1] / 255, s[2] / 255);
                    break;
                case "ks":
                    o.specular = (new XG.Color).setRGB(s[0] / 255, s[1] / 255, s[2] / 255);
                    break;
                case "map_kd":
                    o.map = i(s);
                    break;
                case "map_ks":
                    o.specularMap = i(s);
                    break;
                case "map_light":
                    o.lightMap = i(s);
                    break;
                case "map_normal":
                    o.normalMap = i(s);
                    break;
                case "map_bump":
                    o.bumpMap = i(s);
                    break;
                case "map_gloss":
                    o.glossMap = i(s);
                    break;
                case "ns":
                    o.shininess = s;
                    break;
                case "side":
                    var l = s.toLowerCase();
                    o.side = "double" === l ? XG.DoubleSide : "back" === l ? XG.BackSide : XG.FrontSide;
                    break;
                case "alphatest":
                    o.alphaTest = s;
                    break;
                case "d":
                    1 > s && (o.opacity = s,
                        o.transparent = !0)
            }
        }
        !o.ambient && o.color && (o.ambient = o.color);
        var h = new XG.PhongMaterial(o);
        h.name = e,
            this.materials[e] = h
    }
    ,
    XG.UTF8Loader.GeometryCreator = function () { }
    ,
    XG.UTF8Loader.GeometryCreator.prototype.create = function (e, t) {
        var r, a, i, o, n, s, l, h, d = new XG.Geometry, u = e.length / 8, c = new Float32Array(3 * u), f = new Float32Array(3 * u), p = new Float32Array(2 * u), m = e.length, v = 8;
        for (a = 0,
            i = 0,
            r = i; m > r; r += v)
            o = e[r],
                n = e[r + 1],
                s = e[r + 2],
                c[a++] = o,
                c[a++] = n,
                c[a++] = s;
        for (a = 0,
            i = 3,
            r = i; m > r; r += v)
            l = e[r],
                h = e[r + 1],
                p[a++] = l,
                p[a++] = h;
        for (a = 0,
            i = 5,
            r = i; m > r; r += v)
            o = e[r],
                n = e[r + 1],
                s = e[r + 2],
                f[a++] = o,
                f[a++] = n,
                f[a++] = s;
        return d.addAttributeArray("index", t, 1),
            d.addAttributeArray("position", c, 3),
            d.addAttributeArray("normal", f, 3),
            d.addAttributeArray("uv", p, 2),
            d.offsets = [{
                start: 0,
                count: t.length,
                index: 0
            }],
            d.computeBoundingSphere(),
            d
    }
    ;
var DEFAULT_DECODE_PARAMS = {
    decodeOffsets: [-4095, -4095, -4095, 0, 0, -511, -511, -511],
    decodeScales: [1 / 8191, 1 / 8191, 1 / 8191, 1 / 1023, 1 / 1023, 1 / 1023, 1 / 1023, 1 / 1023]
};
XG.UTF8Loader.prototype.decompressAttribsInner_ = function (e, t, r, a, i, o, n, s) {
    for (var l = 0, h = t; r > h; h++) {
        var d = e.charCodeAt(h);
        l += d >> 1 ^ -(1 & d),
            a[i] = s * (l + n),
            i += o
    }
}
    ,
    XG.UTF8Loader.prototype.decompressIndices_ = function (e, t, r, a, i) {
        for (var o = 0, n = 0; r > n; n++) {
            var s = e.charCodeAt(t++);
            a[i++] = o - s,
                0 === s && o++
        }
    }
    ,
    XG.UTF8Loader.prototype.decompressAABBs_ = function (e, t, r, a, i) {
        for (var o = 6 * r, n = t + o, s = 0, l = new Float32Array(o), h = t; n > h; h += 6) {
            var d = e.charCodeAt(h + 0) + a[0]
                , u = e.charCodeAt(h + 1) + a[1]
                , c = e.charCodeAt(h + 2) + a[2]
                , f = e.charCodeAt(h + 3) + 1 >> 1
                , p = e.charCodeAt(h + 4) + 1 >> 1
                , m = e.charCodeAt(h + 5) + 1 >> 1;
            l[s++] = i[0] * (d + f),
                l[s++] = i[1] * (u + p),
                l[s++] = i[2] * (c + m),
                l[s++] = i[0] * f,
                l[s++] = i[1] * p,
                l[s++] = i[2] * m
        }
        return l
    }
    ,
    XG.UTF8Loader.prototype.decompressMesh = function (e, t, r, a, i, o) {
        for (var n = r.decodeScales.length, s = r.decodeOffsets, l = r.decodeScales, h = t.attribRange[0], d = t.attribRange[1], u = h, c = new Float32Array(n * d), f = 0; n > f; f++) {
            var p = u + d
                , m = l[f];
            m && this.decompressAttribsInner_(e, u, p, c, f, n, s[f], m),
                u = p
        }
        var v = 3 * t.indexRange[1]
            , g = new Uint16Array(v);
        this.decompressIndices_(e, u, v, g, 0);
        var S = void 0
            , x = t.bboxes;
        x && (S = this.decompressAABBs_(e, x, t.names.length, s, l)),
            o(a, i, c, g, S, t)
    }
    ,
    XG.UTF8Loader.prototype.copyAttrib = function (e, t, r, a) {
        for (var i = 0; e > i; i++)
            r[i] = t[e * a + i]
    }
    ,
    XG.UTF8Loader.prototype.decodeAttrib2 = function (e, t, r, a, i, o, n, s, l, h) {
        for (var d = 0; 5 > d; d++) {
            var u = e.charCodeAt(i + o * d + h)
                , c = u >> 1 ^ -(1 & u);
            l[d] += c,
                s[t * h + d] = l[d],
                n[t * h + d] = a[d] * (l[d] + r[d])
        }
    }
    ,
    XG.UTF8Loader.prototype.accumulateNormal = function (e, t, r, a, i) {
        var o = a[8 * e]
            , n = a[8 * e + 1]
            , s = a[8 * e + 2]
            , l = a[8 * t]
            , h = a[8 * t + 1]
            , d = a[8 * t + 2]
            , u = a[8 * r]
            , c = a[8 * r + 1]
            , f = a[8 * r + 2];
        l -= o,
            h -= n,
            d -= s,
            u -= o,
            c -= n,
            f -= s,
            o = h * f - d * c,
            n = d * u - l * f,
            s = l * c - h * u,
            i[3 * e] += o,
            i[3 * e + 1] += n,
            i[3 * e + 2] += s,
            i[3 * t] += o,
            i[3 * t + 1] += n,
            i[3 * t + 2] += s,
            i[3 * r] += o,
            i[3 * r + 1] += n,
            i[3 * r + 2] += s
    }
    ,
    XG.UTF8Loader.prototype.decompressMesh2 = function (e, t, r, a, i, o) {
        for (var n = 96, s = r.decodeScales.length, l = r.decodeOffsets, h = r.decodeScales, d = t.attribRange[0], u = t.attribRange[1], c = t.codeRange[0], f = (t.codeRange[1],
            3 * t.codeRange[2]), p = new Uint16Array(f), m = new Int32Array(3 * u), v = new Uint16Array(s), g = new Uint16Array(s * u), S = new Float32Array(s * u), x = 0, G = 0, M = 0; f > M; M += 3) {
            var y = e.charCodeAt(c++)
                , w = Math.min(M, n);
            if (w > y) {
                var D, X, C, A = y % 3, _ = M - (y - A);
                switch (A) {
                    case 0:
                        D = p[_ + 2],
                            X = p[_ + 1],
                            C = p[_ + 0];
                        break;
                    case 1:
                        D = p[_ + 0],
                            X = p[_ + 2],
                            C = p[_ + 1];
                        break;
                    case 2:
                        D = p[_ + 1],
                            X = p[_ + 0],
                            C = p[_ + 2]
                }
                p[G++] = D,
                    p[G++] = X,
                    y = e.charCodeAt(c++);
                var T = x - y;
                if (p[G++] = T,
                    0 === y) {
                    for (var b = 0; 5 > b; b++) {
                        var P = e.charCodeAt(d + u * b + x)
                            , L = (P >> 1 ^ -(1 & P)) + g[s * D + b] + g[s * X + b] - g[s * C + b];
                        v[b] = L,
                            g[s * x + b] = L,
                            S[s * x + b] = h[b] * (L + l[b])
                    }
                    x++
                } else
                    this.copyAttrib(s, g, v, T);
                this.accumulateNormal(D, X, T, g, m)
            } else {
                var E = x - (y - w);
                p[G++] = E,
                    y === w ? this.decodeAttrib2(e, s, l, h, d, u, S, g, v, x++) : this.copyAttrib(s, g, v, E),
                    y = e.charCodeAt(c++);
                var F = x - y;
                p[G++] = F,
                    0 === y ? this.decodeAttrib2(e, s, l, h, d, u, S, g, v, x++) : this.copyAttrib(s, g, v, F),
                    y = e.charCodeAt(c++);
                var R = x - y;
                if (p[G++] = R,
                    0 === y) {
                    for (var b = 0; 5 > b; b++)
                        v[b] = (g[s * E + b] + g[s * F + b]) / 2;
                    this.decodeAttrib2(e, s, l, h, d, u, S, g, v, x++)
                } else
                    this.copyAttrib(s, g, v, R);
                this.accumulateNormal(E, F, R, g, m)
            }
        }
        for (var M = 0; u > M; M++) {
            var U = m[3 * M]
                , N = m[3 * M + 1]
                , I = m[3 * M + 2]
                , B = 511 / Math.sqrt(U * U + N * N + I * I)
                , O = e.charCodeAt(d + 5 * u + M)
                , k = e.charCodeAt(d + 6 * u + M)
                , V = e.charCodeAt(d + 7 * u + M);
            S[s * M + 5] = B * U + (O >> 1 ^ -(1 & O)),
                S[s * M + 6] = B * N + (k >> 1 ^ -(1 & k)),
                S[s * M + 7] = B * I + (V >> 1 ^ -(1 & V))
        }
        o(a, i, S, p, void 0, t)
    }
    ,
    XG.UTF8Loader.prototype.downloadMesh = function (e, t, r, a, i) {
        function o(e) {
            for (; s < r.length;) {
                var o = r[s]
                    , l = o.indexRange;
                if (l) {
                    var h = l[0] + 3 * l[1];
                    if (e.responseText.length < h)
                        break;
                    n.decompressMesh(e.responseText, o, a, t, s, i)
                } else {
                    var d = o.codeRange
                        , h = d[0] + d[1];
                    if (e.responseText.length < h)
                        break;
                    n.decompressMesh2(e.responseText, o, a, t, s, i)
                }
                ++s
            }
        }
        var n = this
            , s = 0;
        getHttpRequest(e, function (e, t) {
            (200 === e.status || 0 === e.status) && o(e, t)
        }, o)
    }
    ,
    XG.UTF8Loader.prototype.downloadMeshes = function (e, t, r, a) {
        for (var i in t) {
            var o = t[i];
            this.downloadMesh(e + i, i, o, r, a)
        }
    }
    ,
    XG.UTF8Loader.prototype.createMeshCallback = function (e, t, r) {
        var a = 0
            , i = 0
            , o = {}
            , n = {}
            , s = t.urls;
        for (var l in s)
            o[l] = s[l].length,
                n[l] = 0,
                i++;
        var h = []
            , d = []
            , u = new XG.PhongMaterial
            , c = new XG.UTF8Loader.MaterialCreator(e, t.materials, this)
            , f = new XG.UTF8Loader.GeometryCreator
            , p = function (e, t, s, l, p, m) {
                var v = f.create(s, l)
                    , g = c.get(m.material);
                g || (g = u),
                    h.push(v),
                    d.push(g),
                    n[e]++,
                    n[e] === o[e] && (a++,
                        a === i && r(h, d))
            };
        return p
    }
    ,
    XG.UTF8Loader.prototype.downloadModel = function (e, t, r, a) {
        var i = this.createMeshCallback(t, r, a);
        this.downloadMeshes(e, r.urls, r.decodeParams, i)
    }
    ,
    XG.UTF8Loader.prototype.downloadModelJson = function (e, t, r) {
        getJsonRequest(e, function (a) {
            a.decodeParams || (a.decodeParams = t && t.decodeParams ? t.decodeParams : DEFAULT_DECODE_PARAMS),
                a.options = t;
            var i = e.substr(0, e.lastIndexOf("/") + 1)
                , o = i;
            t && t.geometryBase && (i = t.geometryBase,
                "/" !== i.charAt(i.length - 1) && (i += "/")),
                t && t.materialBase && (o = t.materialBase,
                    "/" !== o.charAt(o.length - 1) && (o += "/")),
                this.downloadModel(i, o, a, r)
        }
            .bind(this))
    }
    ,
    XG.CTMLoader = function (e) {
        XG.Loader.call(this, e),
            this.maxWorkerCount = 4,
            this.workerPool = [],
            this.workerState = [],
            this.workerFreeCallbacks = [],
            window.URL = window.URL || window.webkitURL;
        for (var t = new Blob([XG.CTMLoader.workerString], {
            type: "application/x-javascript"
        }), r = window.URL.createObjectURL(t), a = 0; a < this.maxWorkerCount; a++) {
            var i = new Worker(r);
            i.index = a,
                this.workerPool[a] = i,
                this.workerState[a] = 0
        }
    }
    ,
    XG.CTMLoader.prototype = Object.create(XG.Loader.prototype),
    XG.CTMLoader.prototype.loadParts = function (e, finalCallback, r) {
        const that = this;
        var basePath = void 0 !== r && r.basePath ? r.basePath : that.extractUrlBase(e)
        var o = void 0 !== r && void 0 !== r.useCrunchWorker ? r.useCrunchWorker : false;
        var n = void 0 !== r ? r.callbackGeometriesLoaded : null;
        var progressCb = void 0 !== r ? r.callbackProgress : null;
        const onTexLoaded = function (e, texOffsetArr, materials, cb) {
            const offsetLookup = {};
            texOffsetArr.forEach(texOffsetElt => offsetLookup[texOffsetElt[0]] = [texOffsetElt[1], texOffsetElt[2]])

            var c = []
            materials.forEach(mat => {
                mat.properties.texturesToLoad.forEach(tex => {
                    var g = tex[0], texName = tex[1];
                    const texOffsets = offsetLookup[texName];
                    if (texOffsets) {
                        if (texName.toLowerCase().endsWith(".crn")) {
                            var d = texOffsets[0]
                                , u = texOffsets[1];
                            o ? c.push([g, d, u]) : XG.ImageUtils.loadCRNTextureFromPack(g, e, d, u)
                        } else {
                            var d = texOffsets[0];
                            XG.ImageUtils.loadCompressedTextureFromPack(g, e, d)
                        }
                    }
                })
            })

            if (o && c.length > 0) {
                var G = function () {
                    cb()
                };
                XG.ImageUtils.loadMultipleCRNTexturesFromPack(c, e, G)
            } else
                cb()
        };
        const loadTex = function (texUrl, texOffset, mats, cb, i) {
            var o = new XMLHttpRequest;
            o.onreadystatechange = () => {
                if (4 === o.readyState && (200 === o.status || 0 === o.status)) {
                    var texData = o.response;
                    onTexLoaded(texData, texOffset, mats, cb)
                }
            };
            if (i) o.onprogress = (t) => {
                var r = {
                    url: texUrl,
                    loaded: t.loaded,
                    total: t.total
                };
                i(r)
            };
            o.open("GET", texUrl, !0);
            o.responseType = "arraybuffer";
            o.send(null);
        };
        const onLoaded = function (jsonObject) {
            var arr = [], c = false, done = false, p = 0, m = 0; 
            var v = jsonObject.textures && jsonObject.textureOffsets;
            var materials = jsonObject.materials.map(mat => that.createMaterial(mat, basePath, v));

            function r() {
                c && done && finalCallback(arr, materials)
            }
            function geomCb(t) {
                p += 1,
                    arr.push(t),
                    p === jsonObject.offsets.length && (c = !0,
                        n && n(arr, materials),
                        r())
            }
            function isFinished() {
                m += 1,
                    m === jsonObject.textures.length && (done = true, r())
            }

            var url = basePath + jsonObject.data;
            var x = {
                offsets: jsonObject.offsets,
                callbackProgress: progressCb
            };
            that.load(url, geomCb, x);
            if (jsonObject.textures && jsonObject.textureOffsets)
                    jsonObject.textures.forEach((texName, texId)=>{
                        const texUrl = basePath+texName;
                        const texOffset = jsonObject.textureOffsets[texId];
                        loadTex(texUrl, texOffset, materials, isFinished, progressCb);
                    });
            else
                done = true;
        };
        const u = new XMLHttpRequest;
        u.onreadystatechange = function () {
            if (4 === u.readyState && (200 === u.status || 0 === u.status)) {
                var jsonObject = JSON.parse(u.responseText);
                onLoaded(jsonObject)
            }
        }
            ,
            u.open("GET", e, !0),
            u.overrideMimeType && u.overrideMimeType("text/plain; charset=x-user-defined"),
            u.setRequestHeader("Content-Type", "text/plain"),
            u.send(null)
    }
    ,
    XG.CTMLoader.prototype.getWorker = function (e) {
        for (var t, r = 0, a = this.workerPool.length; a > r; r++) {
            var i = this.workerState[r];
            if (0 === i) {
                t = this.workerPool[r],
                    this.workerState[r] = 1;
                break
            }
        }
        void 0 === t ? this.workerFreeCallbacks.push(e) : e(t)
    }
    ,
    XG.CTMLoader.prototype.releaseWorker = function (e) {
        var t = this.workerFreeCallbacks.shift();
        t ? t(e) : this.workerState[e.index] = 0
    }
    ,
    XG.CTMLoader.prototype.load = function (e, geomCb, r) {
        var a = this
            , i = void 0 !== r && void 0 !== r.offsets ? r.offsets : [0]
            , o = void 0 !== r && void 0 !== r.callbackProgress ? r.callbackProgress : null
            , n = new XMLHttpRequest;
        n.onreadystatechange = function () {
            if (4 === n.readyState)
                if (200 === n.status || 0 === n.status) {
                    var r = n.response
                        , o = function (e) {
                            e.onmessage = function (r) {
                                for (var i = r.data.f, o = 0; o < i.length; o++) {
                                    var n = i[o];
                                    a.createModelBuffers(n, geomCb)
                                }
                                Date.now();
                                a.releaseWorker(e)
                            }
                                ;
                            Date.now();
                            e.postMessage = e.webkitPostMessage || e.postMessage,
                                e.postMessage({
                                    data: r,
                                    offsets: i
                                }, [r])
                        };
                    a.getWorker(o)
                } else
                    console.error("XG.CTMLoader: Couldn't load [" + e + "] [" + n.status + "]")
        }
            ,
            o && (n.onprogress = function (t) {
                var r = {
                    url: e,
                    loaded: t.loaded,
                    total: t.total
                };
                o(r)
            }
            ),
            n.open("GET", e, !0),
            n.responseType = "arraybuffer",
            n.send(null)
    }
    ,
    XG.CTMLoader.prototype.createModelBuffers = function (e, geomCb) {
        var r = function () {
            var t = this
                , r = !0;
            XG.Geometry.call(this);
            var a, i, o = e.body.indices, n = e.body.vertices, s = e.body.normals;
            if (void 0 !== e.body.uvMaps && e.body.uvMaps.length > 0 && (a = e.body.uvMaps[0].uv),
                void 0 !== e.body.attrMaps && e.body.attrMaps.length > 0 && "Color" === e.body.attrMaps[0].name && (i = e.body.attrMaps[0].attr),
                r) {
                var l, h, d, u = new Uint32Array(o.length), c = new Float32Array(n.length);
                s && (l = new Float32Array(s.length)),
                    a && (h = new Float32Array(a.length)),
                    i && (d = new Float32Array(i.length));
                for (var f, p, m, v = {}, g = 0, S = function (e) {
                    if (void 0 === v[e]) {
                        v[e] = g;
                        var t = 3 * e
                            , r = 3 * e + 1
                            , o = 3 * e + 2
                            , u = 3 * g
                            , f = 3 * g + 1
                            , p = 3 * g + 2;
                        c[u] = n[t],
                            c[f] = n[r],
                            c[p] = n[o],
                            s && (l[u] = s[t],
                                l[f] = s[r],
                                l[p] = s[o]),
                            a && (h[2 * g] = a[2 * e],
                                h[2 * g + 1] = a[2 * e + 1]),
                            i && (d[4 * g] = i[4 * e],
                                d[4 * g + 1] = i[4 * e + 1],
                                d[4 * g + 2] = i[4 * e + 2],
                                d[4 * g + 3] = i[4 * e + 3]),
                            g += 1
                    }
                }, x = 0; x < o.length; x += 3)
                    f = o[x],
                        p = o[x + 1],
                        m = o[x + 2],
                        S(f),
                        S(p),
                        S(m),
                        u[x] = v[f],
                        u[x + 1] = v[p],
                        u[x + 2] = v[m];
                o = u,
                    n = c,
                    s && (s = l),
                    a && (a = h),
                    i && (i = d)
            }
            t.offsets = [];
            for (var G = o, M = 0, y = n.length, w = 0, D = y, x = 0; x < G.length;) {
                for (var X = 0; 3 > X; ++X) {
                    var C = G[x++];
                    y > C && (y = C),
                        C > w && (w = C)
                }
                if (w - y > 65534) {
                    x -= 3;
                    for (var A = M; x > A; ++A)
                        G[A] -= D;
                    t.offsets.push({
                        start: M,
                        count: x - M,
                        index: D
                    }),
                        M = x,
                        y = n.length,
                        w = 0
                }
                D = y
            }
            for (var A = M; x > A; ++A)
                G[A] -= D;
            t.offsets.push({
                start: M,
                count: x - M,
                index: D
            });
            var _ = new Uint16Array(o);
            t.addAttributeArray("index", _, 1),
                t.addAttributeArray("position", n, 3),
                void 0 !== s && t.addAttributeArray("normal", s, 3),
                void 0 !== a && t.addAttributeArray("uv", a, 2),
                void 0 !== i && t.addAttributeArray("color", i, 4)
        };
        r.prototype = Object.create(XG.Geometry.prototype);
        var a = new r;
        void 0 === a.attributes.normal && a.computeVertexNormals(),
            geomCb(a)
    }
    ,
    XG.CTMLoader.workerString = ["var LZMA = LZMA || {};", "", "LZMA.OutWindow = function(){", "  this._windowSize = 0;", "};", "", "LZMA.OutWindow.prototype.create = function(windowSize){", "  if ( (!this._buffer) || (this._windowSize !== windowSize) ){", "    this._buffer = [];", "  }", "  this._windowSize = windowSize;", "  this._pos = 0;", "  this._streamPos = 0;", "};", "", "LZMA.OutWindow.prototype.flush = function(){", "  var size = this._pos - this._streamPos;", "  if (size !== 0){", "    while(size --){", "      this._stream.writeByte(this._buffer[this._streamPos ++]);", "    }", "    if (this._pos >= this._windowSize){", "      this._pos = 0;", "    }", "    this._streamPos = this._pos;", "  }", "};", "", "LZMA.OutWindow.prototype.releaseStream = function(){", "  this.flush();", "  this._stream = null;", "};", "", "LZMA.OutWindow.prototype.setStream = function(stream){", "  this.releaseStream();", "  this._stream = stream;", "};", "", "LZMA.OutWindow.prototype.init = function(solid){", "  if (!solid){", "    this._streamPos = 0;", "    this._pos = 0;", "  }", "};", "", "LZMA.OutWindow.prototype.copyBlock = function(distance, len){", "  var pos = this._pos - distance - 1;", "  if (pos < 0){", "    pos += this._windowSize;", "  }", "  while(len --){", "    if (pos >= this._windowSize){", "      pos = 0;", "    }", "    this._buffer[this._pos ++] = this._buffer[pos ++];", "    if (this._pos >= this._windowSize){", "      this.flush();", "    }", "  }", "};", "", "LZMA.OutWindow.prototype.putByte = function(b){", "  this._buffer[this._pos ++] = b;", "  if (this._pos >= this._windowSize){", "    this.flush();", "  }", "};", "", "LZMA.OutWindow.prototype.getByte = function(distance){", "  var pos = this._pos - distance - 1;", "  if (pos < 0){", "    pos += this._windowSize;", "  }", "  return this._buffer[pos];", "};", "", "LZMA.RangeDecoder = function(){", "};", "", "LZMA.RangeDecoder.prototype.setStream = function(stream){", "  this._stream = stream;", "};", "", "LZMA.RangeDecoder.prototype.releaseStream = function(){", "  this._stream = null;", "};", "", "LZMA.RangeDecoder.prototype.init = function(){", "  var i = 5;", "", "  this._code = 0;", "  this._range = -1;", "", "  while(i --){", "    this._code = (this._code << 8) | this._stream.readByte();", "  }", "};", "", "LZMA.RangeDecoder.prototype.decodeDirectBits = function(numTotalBits){", "  var result = 0, i = numTotalBits, t;", "", "  while(i --){", "    this._range >>>= 1;", "    t = (this._code - this._range) >>> 31;", "    this._code -= this._range & (t - 1);", "    result = (result << 1) | (1 - t);", "", "    if ( (this._range & 0xff000000) === 0){", "      this._code = (this._code << 8) | this._stream.readByte();", "      this._range <<= 8;", "    }", "  }", "", "  return result;", "};", "", "LZMA.RangeDecoder.prototype.decodeBit = function(probs, index){", "  var prob = probs[index],", "      newBound = (this._range >>> 11) * prob;", "", "  if ( (this._code ^ 0x80000000) < (newBound ^ 0x80000000) ){", "    this._range = newBound;", "    probs[index] += (2048 - prob) >>> 5;", "    if ( (this._range & 0xff000000) === 0){", "      this._code = (this._code << 8) | this._stream.readByte();", "      this._range <<= 8;", "    }", "    return 0;", "  }", "", "  this._range -= newBound;", "  this._code -= newBound;", "  probs[index] -= prob >>> 5;", "  if ( (this._range & 0xff000000) === 0){", "    this._code = (this._code << 8) | this._stream.readByte();", "    this._range <<= 8;", "  }", "  return 1;", "};", "", "LZMA.initBitModels = function(probs, len){", "  while(len --){", "    probs[len] = 1024;", "  }", "};", "", "LZMA.BitTreeDecoder = function(numBitLevels){", "  this._models = [];", "  this._numBitLevels = numBitLevels;", "};", "", "LZMA.BitTreeDecoder.prototype.init = function(){", "  LZMA.initBitModels(this._models, 1 << this._numBitLevels);", "};", "", "LZMA.BitTreeDecoder.prototype.decode = function(rangeDecoder){", "  var m = 1, i = this._numBitLevels;", "", "  while(i --){", "    m = (m << 1) | rangeDecoder.decodeBit(this._models, m);", "  }", "  return m - (1 << this._numBitLevels);", "};", "", "LZMA.BitTreeDecoder.prototype.reverseDecode = function(rangeDecoder){", "  var m = 1, symbol = 0, i = 0, bit;", "", "  for (; i < this._numBitLevels; ++ i){", "    bit = rangeDecoder.decodeBit(this._models, m);", "    m = (m << 1) | bit;", "    symbol |= bit << i;", "  }", "  return symbol;", "};", "", "LZMA.reverseDecode2 = function(models, startIndex, rangeDecoder, numBitLevels){", "  var m = 1, symbol = 0, i = 0, bit;", "", "  for (; i < numBitLevels; ++ i){", "    bit = rangeDecoder.decodeBit(models, startIndex + m);", "    m = (m << 1) | bit;", "    symbol |= bit << i;", "  }", "  return symbol;", "};", "", "LZMA.LenDecoder = function(){", "  this._choice = [];", "  this._lowCoder = [];", "  this._midCoder = [];", "  this._highCoder = new LZMA.BitTreeDecoder(8);", "  this._numPosStates = 0;", "};", "", "LZMA.LenDecoder.prototype.create = function(numPosStates){", "  for (; this._numPosStates < numPosStates; ++ this._numPosStates){", "    this._lowCoder[this._numPosStates] = new LZMA.BitTreeDecoder(3);", "    this._midCoder[this._numPosStates] = new LZMA.BitTreeDecoder(3);", "  }", "};", "", "LZMA.LenDecoder.prototype.init = function(){", "  var i = this._numPosStates;", "  LZMA.initBitModels(this._choice, 2);", "  while(i --){", "    this._lowCoder[i].init();", "    this._midCoder[i].init();", "  }", "  this._highCoder.init();", "};", "", "LZMA.LenDecoder.prototype.decode = function(rangeDecoder, posState){", "  if (rangeDecoder.decodeBit(this._choice, 0) === 0){", "    return this._lowCoder[posState].decode(rangeDecoder);", "  }", "  if (rangeDecoder.decodeBit(this._choice, 1) === 0){", "    return 8 + this._midCoder[posState].decode(rangeDecoder);", "  }", "  return 16 + this._highCoder.decode(rangeDecoder);", "};", "", "LZMA.Decoder2 = function(){", "  this._decoders = [];", "};", "", "LZMA.Decoder2.prototype.init = function(){", "  LZMA.initBitModels(this._decoders, 0x300);", "};", "", "LZMA.Decoder2.prototype.decodeNormal = function(rangeDecoder){", "  var symbol = 1;", "", "  do{", "    symbol = (symbol << 1) | rangeDecoder.decodeBit(this._decoders, symbol);", "  }while(symbol < 0x100);", "", "  return symbol & 0xff;", "};", "", "LZMA.Decoder2.prototype.decodeWithMatchByte = function(rangeDecoder, matchByte){", "  var symbol = 1, matchBit, bit;", "", "  do{", "    matchBit = (matchByte >> 7) & 1;", "    matchByte <<= 1;", "    bit = rangeDecoder.decodeBit(this._decoders, ( (1 + matchBit) << 8) + symbol);", "    symbol = (symbol << 1) | bit;", "    if (matchBit !== bit){", "      while(symbol < 0x100){", "        symbol = (symbol << 1) | rangeDecoder.decodeBit(this._decoders, symbol);", "      }", "      break;", "    }", "  }while(symbol < 0x100);", "", "  return symbol & 0xff;", "};", "", "LZMA.LiteralDecoder = function(){", "};", "", "LZMA.LiteralDecoder.prototype.create = function(numPosBits, numPrevBits){", "  var i;", "", "  if (this._coders", "    && (this._numPrevBits === numPrevBits)", "    && (this._numPosBits === numPosBits) ){", "    return;", "  }", "  this._numPosBits = numPosBits;", "  this._posMask = (1 << numPosBits) - 1;", "  this._numPrevBits = numPrevBits;", "", "  this._coders = [];", "", "  i = 1 << (this._numPrevBits + this._numPosBits);", "  while(i --){", "    this._coders[i] = new LZMA.Decoder2();", "  }", "};", "", "LZMA.LiteralDecoder.prototype.init = function(){", "  var i = 1 << (this._numPrevBits + this._numPosBits);", "  while(i --){", "    this._coders[i].init();", "  }", "};", "", "LZMA.LiteralDecoder.prototype.getDecoder = function(pos, prevByte){", "  return this._coders[( (pos & this._posMask) << this._numPrevBits)", "    + ( (prevByte & 0xff) >>> (8 - this._numPrevBits) )];", "};", "", "LZMA.Decoder = function(){", "  this._outWindow = new LZMA.OutWindow();", "  this._rangeDecoder = new LZMA.RangeDecoder();", "  this._isMatchDecoders = [];", "  this._isRepDecoders = [];", "  this._isRepG0Decoders = [];", "  this._isRepG1Decoders = [];", "  this._isRepG2Decoders = [];", "  this._isRep0LongDecoders = [];", "  this._posSlotDecoder = [];", "  this._posDecoders = [];", "  this._posAlignDecoder = new LZMA.BitTreeDecoder(4);", "  this._lenDecoder = new LZMA.LenDecoder();", "  this._repLenDecoder = new LZMA.LenDecoder();", "  this._literalDecoder = new LZMA.LiteralDecoder();", "  this._dictionarySize = -1;", "  this._dictionarySizeCheck = -1;", "", "  this._posSlotDecoder[0] = new LZMA.BitTreeDecoder(6);", "  this._posSlotDecoder[1] = new LZMA.BitTreeDecoder(6);", "  this._posSlotDecoder[2] = new LZMA.BitTreeDecoder(6);", "  this._posSlotDecoder[3] = new LZMA.BitTreeDecoder(6);", "};", "", "LZMA.Decoder.prototype.setDictionarySize = function(dictionarySize){", "  if (dictionarySize < 0){", "    return false;", "  }", "  if (this._dictionarySize !== dictionarySize){", "    this._dictionarySize = dictionarySize;", "    this._dictionarySizeCheck = Math.max(this._dictionarySize, 1);", "    this._outWindow.create( Math.max(this._dictionarySizeCheck, 4096) );", "  }", "  return true;", "};", "", "LZMA.Decoder.prototype.setLcLpPb = function(lc, lp, pb){", "  var numPosStates = 1 << pb;", "", "  if (lc > 8 || lp > 4 || pb > 4){", "    return false;", "  }", "", "  this._literalDecoder.create(lp, lc);", "", "  this._lenDecoder.create(numPosStates);", "  this._repLenDecoder.create(numPosStates);", "  this._posStateMask = numPosStates - 1;", "", "  return true;", "};", "", "LZMA.Decoder.prototype.init = function(){", "  var i = 4;", "", "  this._outWindow.init(false);", "", "  LZMA.initBitModels(this._isMatchDecoders, 192);", "  LZMA.initBitModels(this._isRep0LongDecoders, 192);", "  LZMA.initBitModels(this._isRepDecoders, 12);", "  LZMA.initBitModels(this._isRepG0Decoders, 12);", "  LZMA.initBitModels(this._isRepG1Decoders, 12);", "  LZMA.initBitModels(this._isRepG2Decoders, 12);", "  LZMA.initBitModels(this._posDecoders, 114);", "", "  this._literalDecoder.init();", "", "  while(i --){", "    this._posSlotDecoder[i].init();", "  }", "", "  this._lenDecoder.init();", "  this._repLenDecoder.init();", "  this._posAlignDecoder.init();", "  this._rangeDecoder.init();", "};", "", "LZMA.Decoder.prototype.decode = function(inStream, outStream, outSize){", "  var state = 0, rep0 = 0, rep1 = 0, rep2 = 0, rep3 = 0, nowPos64 = 0, prevByte = 0,", "      posState, decoder2, len, distance, posSlot, numDirectBits;", "", "  this._rangeDecoder.setStream(inStream);", "  this._outWindow.setStream(outStream);", "", "  this.init();", "", "  while(outSize < 0 || nowPos64 < outSize){", "    posState = nowPos64 & this._posStateMask;", "", "    if (this._rangeDecoder.decodeBit(this._isMatchDecoders, (state << 4) + posState) === 0){", "      decoder2 = this._literalDecoder.getDecoder(nowPos64 ++, prevByte);", "", "      if (state >= 7){", "        prevByte = decoder2.decodeWithMatchByte(this._rangeDecoder, this._outWindow.getByte(rep0) );", "      }else{", "        prevByte = decoder2.decodeNormal(this._rangeDecoder);", "      }", "      this._outWindow.putByte(prevByte);", "", "      state = state < 4? 0: state - (state < 10? 3: 6);", "", "    }else{", "", "      if (this._rangeDecoder.decodeBit(this._isRepDecoders, state) === 1){", "        len = 0;", "        if (this._rangeDecoder.decodeBit(this._isRepG0Decoders, state) === 0){", "          if (this._rangeDecoder.decodeBit(this._isRep0LongDecoders, (state << 4) + posState) === 0){", "            state = state < 7? 9: 11;", "            len = 1;", "          }", "        }else{", "          if (this._rangeDecoder.decodeBit(this._isRepG1Decoders, state) === 0){", "            distance = rep1;", "          }else{", "            if (this._rangeDecoder.decodeBit(this._isRepG2Decoders, state) === 0){", "              distance = rep2;", "            }else{", "              distance = rep3;", "              rep3 = rep2;", "            }", "            rep2 = rep1;", "          }", "          rep1 = rep0;", "          rep0 = distance;", "        }", "        if (len === 0){", "          len = 2 + this._repLenDecoder.decode(this._rangeDecoder, posState);", "          state = state < 7? 8: 11;", "        }", "      }else{", "        rep3 = rep2;", "        rep2 = rep1;", "        rep1 = rep0;", "", "        len = 2 + this._lenDecoder.decode(this._rangeDecoder, posState);", "        state = state < 7? 7: 10;", "", "        posSlot = this._posSlotDecoder[len <= 5? len - 2: 3].decode(this._rangeDecoder);", "        if (posSlot >= 4){", "", "          numDirectBits = (posSlot >> 1) - 1;", "          rep0 = (2 | (posSlot & 1) ) << numDirectBits;", "", "          if (posSlot < 14){", "            rep0 += LZMA.reverseDecode2(this._posDecoders,", "                rep0 - posSlot - 1, this._rangeDecoder, numDirectBits);", "          }else{", "            rep0 += this._rangeDecoder.decodeDirectBits(numDirectBits - 4) << 4;", "            rep0 += this._posAlignDecoder.reverseDecode(this._rangeDecoder);", "            if (rep0 < 0){", "              if (rep0 === -1){", "                break;", "              }", "              return false;", "            }", "          }", "        }else{", "          rep0 = posSlot;", "        }", "      }", "", "      if (rep0 >= nowPos64 || rep0 >= this._dictionarySizeCheck){", "        return false;", "      }", "", "      this._outWindow.copyBlock(rep0, len);", "      nowPos64 += len;", "      prevByte = this._outWindow.getByte(0);", "    }", "  }", "", "  this._outWindow.flush();", "  this._outWindow.releaseStream();", "  this._rangeDecoder.releaseStream();", "", "  return true;", "};", "", "LZMA.Decoder.prototype.setDecoderProperties = function(properties){", "  var value, lc, lp, pb, dictionarySize;", "", "  if (properties.size < 5){", "    return false;", "  }", "", "  value = properties.readByte();", "  lc = value % 9;", "  value = ~~(value / 9);", "  lp = value % 5;", "  pb = ~~(value / 5);", "", "  if ( !this.setLcLpPb(lc, lp, pb) ){", "    return false;", "  }", "", "  dictionarySize = properties.readByte();", "  dictionarySize |= properties.readByte() << 8;", "  dictionarySize |= properties.readByte() << 16;", "  dictionarySize += properties.readByte() * 16777216;", "", "  return this.setDictionarySize(dictionarySize);", "};", "", "LZMA.decompress = function(properties, inStream, outStream, outSize){", "  var decoder = new LZMA.Decoder();", "", "  if ( !decoder.setDecoderProperties(properties) ){", '    throw "Incorrect stream properties";', "  }", "", "  if ( !decoder.decode(inStream, outStream, outSize) ){", '    throw "Error in data stream";', "  }", "", "  return true;", "};", "", "LZMA.decompressFile = function(inStream, outStream){", "  var decoder = new LZMA.Decoder(), outSize;", "", "  if ( !decoder.setDecoderProperties(inStream) ){", '    throw "Incorrect stream properties";', "  }", "", "  outSize = inStream.readByte();", "  outSize |= inStream.readByte() << 8;", "  outSize |= inStream.readByte() << 16;", "  outSize += inStream.readByte() * 16777216;", "", "  inStream.readByte();", "  inStream.readByte();", "  inStream.readByte();", "  inStream.readByte();", "", "  if ( !decoder.decode(inStream, outStream, outSize) ){", '    throw "Error in data stream";', "  }", "", "  return true;", "};", "", "var CTM = CTM || {};", "", "CTM.CompressionMethod = {", "  RAW: 0x00574152,", "  MG1: 0x0031474d,", "  MG2: 0x0032474d", "};", "", "CTM.Flags = {", "  NORMALS: 0x00000001", "};", "", "CTM.File = function(stream){", "  this.load(stream);", "};", "", "CTM.File.prototype.load = function(stream){", "  this.header = new CTM.FileHeader(stream);", "", "  this.body = new CTM.FileBody(this.header);", "", "  this.getReader().read(stream, this.body);", "};", "", "CTM.File.prototype.getReader = function(){", "  var reader;", "", "  switch(this.header.compressionMethod){", "    case CTM.CompressionMethod.RAW:", "      reader = new CTM.ReaderRAW();", "      break;", "    case CTM.CompressionMethod.MG1:", "      reader = new CTM.ReaderMG1();", "      break;", "    case CTM.CompressionMethod.MG2:", "      reader = new CTM.ReaderMG2();", "      break;", "  }", "", "  return reader;", "};", "", "CTM.FileHeader = function(stream){", '  stream.readInt32(); //magic "OCTM"', "  this.fileFormat = stream.readInt32();", "  this.compressionMethod = stream.readInt32();", "  this.vertexCount = stream.readInt32();", "  this.triangleCount = stream.readInt32();", "  this.uvMapCount = stream.readInt32();", "  this.attrMapCount = stream.readInt32();", "  this.flags = stream.readInt32();", "  this.comment = stream.readString();", "};", "", "CTM.FileHeader.prototype.hasNormals = function(){", "  return this.flags & CTM.Flags.NORMALS;", "};", "", "CTM.FileBody = function(header){", "  var i = header.triangleCount * 3,", "      v = header.vertexCount * 3,", "      n = header.hasNormals()? header.vertexCount * 3: 0,", "      u = header.vertexCount * 2,", "      a = header.vertexCount * 4,", "      j = 0;", "", "  var data = new ArrayBuffer(", "    (i + v + n + (u * header.uvMapCount) + (a * header.attrMapCount) ) * 4);", "", "  this.indices = new Uint32Array(data, 0, i);", "", "  this.vertices = new Float32Array(data, i * 4, v);", "", "  if ( header.hasNormals() ){", "    this.normals = new Float32Array(data, (i + v) * 4, n);", "  }", "", "  if (header.uvMapCount){", "    this.uvMaps = [];", "    for (j = 0; j < header.uvMapCount; ++ j){", "      this.uvMaps[j] = {uv: new Float32Array(data,", "        (i + v + n + (j * u) ) * 4, u) };", "    }", "  }", "", "  if (header.attrMapCount){", "    this.attrMaps = [];", "    for (j = 0; j < header.attrMapCount; ++ j){", "      this.attrMaps[j] = {attr: new Float32Array(data,", "        (i + v + n + (u * header.uvMapCount) + (j * a) ) * 4, a) };", "    }", "  }", "};", "", "CTM.FileMG2Header = function(stream){", '  stream.readInt32(); //magic "MG2H"', "  this.vertexPrecision = stream.readFloat32();", "  this.normalPrecision = stream.readFloat32();", "  this.lowerBoundx = stream.readFloat32();", "  this.lowerBoundy = stream.readFloat32();", "  this.lowerBoundz = stream.readFloat32();", "  this.higherBoundx = stream.readFloat32();", "  this.higherBoundy = stream.readFloat32();", "  this.higherBoundz = stream.readFloat32();", "  this.divx = stream.readInt32();", "  this.divy = stream.readInt32();", "  this.divz = stream.readInt32();", "", "  this.sizex = (this.higherBoundx - this.lowerBoundx) / this.divx;", "  this.sizey = (this.higherBoundy - this.lowerBoundy) / this.divy;", "  this.sizez = (this.higherBoundz - this.lowerBoundz) / this.divz;", "};", "", "CTM.ReaderRAW = function(){", "};", "", "CTM.ReaderRAW.prototype.read = function(stream, body){", "  this.readIndices(stream, body.indices);", "  this.readVertices(stream, body.vertices);", "", "  if (body.normals){", "    this.readNormals(stream, body.normals);", "  }", "  if (body.uvMaps){", "    this.readUVMaps(stream, body.uvMaps);", "  }", "  if (body.attrMaps){", "    this.readAttrMaps(stream, body.attrMaps);", "  }", "};", "", "CTM.ReaderRAW.prototype.readIndices = function(stream, indices){", '  stream.readInt32(); //magic "INDX"', "  stream.readArrayInt32(indices);", "};", "", "CTM.ReaderRAW.prototype.readVertices = function(stream, vertices){", '  stream.readInt32(); //magic "VERT"', "  stream.readArrayFloat32(vertices);", "};", "", "CTM.ReaderRAW.prototype.readNormals = function(stream, normals){", '  stream.readInt32(); //magic "NORM"', "  stream.readArrayFloat32(normals);", "};", "", "CTM.ReaderRAW.prototype.readUVMaps = function(stream, uvMaps){", "  var i = 0;", "  for (; i < uvMaps.length; ++ i){", '    stream.readInt32(); //magic "TEXC"', "", "    uvMaps[i].name = stream.readString();", "    uvMaps[i].filename = stream.readString();", "    stream.readArrayFloat32(uvMaps[i].uv);", "  }", "};", "", "CTM.ReaderRAW.prototype.readAttrMaps = function(stream, attrMaps){", "  var i = 0;", "  for (; i < attrMaps.length; ++ i){", '    stream.readInt32(); //magic "ATTR"', "", "    attrMaps[i].name = stream.readString();", "    stream.readArrayFloat32(attrMaps[i].attr);", "  }", "};", "", "CTM.ReaderMG1 = function(){", "};", "", "CTM.ReaderMG1.prototype.read = function(stream, body){", "  this.readIndices(stream, body.indices);", "  this.readVertices(stream, body.vertices);", "", "  if (body.normals){", "    this.readNormals(stream, body.normals);", "  }", "  if (body.uvMaps){", "    this.readUVMaps(stream, body.uvMaps);", "  }", "  if (body.attrMaps){", "    this.readAttrMaps(stream, body.attrMaps);", "  }", "};", "", "CTM.ReaderMG1.prototype.readIndices = function(stream, indices){", '  stream.readInt32(); //magic "INDX"', "  stream.readInt32(); //packed size", "", "  var interleaved = new CTM.InterleavedStream(indices, 3);", "  LZMA.decompress(stream, stream, interleaved, interleaved.data.length);", "", "  CTM.restoreIndices(indices, indices.length);", "};", "", "CTM.ReaderMG1.prototype.readVertices = function(stream, vertices){", '  stream.readInt32(); //magic "VERT"', "  stream.readInt32(); //packed size", "", "  var interleaved = new CTM.InterleavedStream(vertices, 1);", "  LZMA.decompress(stream, stream, interleaved, interleaved.data.length);", "};", "", "CTM.ReaderMG1.prototype.readNormals = function(stream, normals){", '  stream.readInt32(); //magic "NORM"', "  stream.readInt32(); //packed size", "", "  var interleaved = new CTM.InterleavedStream(normals, 3);", "  LZMA.decompress(stream, stream, interleaved, interleaved.data.length);", "};", "", "CTM.ReaderMG1.prototype.readUVMaps = function(stream, uvMaps){", "  var i = 0;", "  for (; i < uvMaps.length; ++ i){", '    stream.readInt32(); //magic "TEXC"', "", "    uvMaps[i].name = stream.readString();", "    uvMaps[i].filename = stream.readString();", "", "    stream.readInt32(); //packed size", "", "    var interleaved = new CTM.InterleavedStream(uvMaps[i].uv, 2);", "    LZMA.decompress(stream, stream, interleaved, interleaved.data.length);", "  }", "};", "", "CTM.ReaderMG1.prototype.readAttrMaps = function(stream, attrMaps){", "  var i = 0;", "  for (; i < attrMaps.length; ++ i){", '    stream.readInt32(); //magic "ATTR"', "", "    attrMaps[i].name = stream.readString();", "", "    stream.readInt32(); //packed size", "", "    var interleaved = new CTM.InterleavedStream(attrMaps[i].attr, 4);", "    LZMA.decompress(stream, stream, interleaved, interleaved.data.length);", "  }", "};", "", "CTM.ReaderMG2 = function(){", "};", "", "CTM.ReaderMG2.prototype.read = function(stream, body){", "  this.MG2Header = new CTM.FileMG2Header(stream);", "", "  this.readVertices(stream, body.vertices);", "  this.readIndices(stream, body.indices);", "", "  if (body.normals){", "    this.readNormals(stream, body);", "  }", "  if (body.uvMaps){", "    this.readUVMaps(stream, body.uvMaps);", "  }", "  if (body.attrMaps){", "    this.readAttrMaps(stream, body.attrMaps);", "  }", "};", "", "CTM.ReaderMG2.prototype.readVertices = function(stream, vertices){", '  stream.readInt32(); //magic "VERT"', "  stream.readInt32(); //packed size", "", "  var interleaved = new CTM.InterleavedStream(vertices, 3);", "  LZMA.decompress(stream, stream, interleaved, interleaved.data.length);", "", "  var gridIndices = this.readGridIndices(stream, vertices);", "", "  CTM.restoreVertices(vertices, this.MG2Header, gridIndices, this.MG2Header.vertexPrecision);", "};", "", "CTM.ReaderMG2.prototype.readGridIndices = function(stream, vertices){", '  stream.readInt32(); //magic "GIDX"', "  stream.readInt32(); //packed size", "", "  var gridIndices = new Uint32Array(vertices.length / 3);", "", "  var interleaved = new CTM.InterleavedStream(gridIndices, 1);", "  LZMA.decompress(stream, stream, interleaved, interleaved.data.length);", "", "  CTM.restoreGridIndices(gridIndices, gridIndices.length);", "", "  return gridIndices;", "};", "", "CTM.ReaderMG2.prototype.readIndices = function(stream, indices){", '  stream.readInt32(); //magic "INDX"', "  stream.readInt32(); //packed size", "", "  var interleaved = new CTM.InterleavedStream(indices, 3);", "  LZMA.decompress(stream, stream, interleaved, interleaved.data.length);", "", "  CTM.restoreIndices(indices, indices.length);", "};", "", "CTM.ReaderMG2.prototype.readNormals = function(stream, body){", '  stream.readInt32(); //magic "NORM"', "  stream.readInt32(); //packed size", "", "  var interleaved = new CTM.InterleavedStream(body.normals, 3);", "  LZMA.decompress(stream, stream, interleaved, interleaved.data.length);", "", "  var smooth = CTM.calcSmoothNormals(body.indices, body.vertices);", "", "  CTM.restoreNormals(body.normals, smooth, this.MG2Header.normalPrecision);", "};", "", "CTM.ReaderMG2.prototype.readUVMaps = function(stream, uvMaps){", "  var i = 0;", "  for (; i < uvMaps.length; ++ i){", '    stream.readInt32(); //magic "TEXC"', "", "    uvMaps[i].name = stream.readString();", "    uvMaps[i].filename = stream.readString();", "", "    var precision = stream.readFloat32();", "", "    stream.readInt32(); //packed size", "", "    var interleaved = new CTM.InterleavedStream(uvMaps[i].uv, 2);", "    LZMA.decompress(stream, stream, interleaved, interleaved.data.length);", "", "    CTM.restoreMap(uvMaps[i].uv, 2, precision);", "  }", "};", "", "CTM.ReaderMG2.prototype.readAttrMaps = function(stream, attrMaps){", "  var i = 0;", "  for (; i < attrMaps.length; ++ i){", '    stream.readInt32(); //magic "ATTR"', "", "    attrMaps[i].name = stream.readString();", "", "    var precision = stream.readFloat32();", "", "    stream.readInt32(); //packed size", "", "    var interleaved = new CTM.InterleavedStream(attrMaps[i].attr, 4);", "    LZMA.decompress(stream, stream, interleaved, interleaved.data.length);", "", "    CTM.restoreMap(attrMaps[i].attr, 4, precision);", "  }", "};", "", "CTM.restoreIndices = function(indices, len){", "  var i = 3;", "  if (len > 0){", "    indices[2] += indices[0];", "    indices[1] += indices[0];", "  }", "  for (; i < len; i += 3){", "    indices[i] += indices[i - 3];", "", "    if (indices[i] === indices[i - 3]){", "      indices[i + 1] += indices[i - 2];", "    }else{", "      indices[i + 1] += indices[i];", "    }", "", "    indices[i + 2] += indices[i];", "  }", "};", "", "CTM.restoreGridIndices = function(gridIndices, len){", "  var i = 1;", "  for (; i < len; ++ i){", "    gridIndices[i] += gridIndices[i - 1];", "  }", "};", "", "CTM.restoreVertices = function(vertices, grid, gridIndices, precision){", "  var gridIdx, delta, x, y, z,", "      intVertices = new Uint32Array(vertices.buffer, vertices.byteOffset, vertices.length),", "      ydiv = grid.divx, zdiv = ydiv * grid.divy,", "      prevGridIdx = 0x7fffffff, prevDelta = 0,", "      i = 0, j = 0, len = gridIndices.length;", "", "  for (; i < len; j += 3){", "    x = gridIdx = gridIndices[i ++];", "", "    z = ~~(x / zdiv);", "    x -= ~~(z * zdiv);", "    y = ~~(x / ydiv);", "    x -= ~~(y * ydiv);", "", "    delta = intVertices[j];", "    if (gridIdx === prevGridIdx){", "      delta += prevDelta;", "    }", "", "    vertices[j]     = grid.lowerBoundx +", "      x * grid.sizex + precision * delta;", "    vertices[j + 1] = grid.lowerBoundy +", "      y * grid.sizey + precision * intVertices[j + 1];", "    vertices[j + 2] = grid.lowerBoundz +", "      z * grid.sizez + precision * intVertices[j + 2];", "", "    prevGridIdx = gridIdx;", "    prevDelta = delta;", "  }", "};", "", "CTM.restoreNormals = function(normals, smooth, precision){", "  var ro, phi, theta, sinPhi,", "      nx, ny, nz, by, bz, len,", "      intNormals = new Uint32Array(normals.buffer, normals.byteOffset, normals.length),", "      i = 0, k = normals.length,", "      PI_DIV_2 = 3.141592653589793238462643 * 0.5;", "", "  for (; i < k; i += 3){", "    ro = intNormals[i] * precision;", "    phi = intNormals[i + 1];", "", "    if (phi === 0){", "      normals[i]     = smooth[i]     * ro;", "      normals[i + 1] = smooth[i + 1] * ro;", "      normals[i + 2] = smooth[i + 2] * ro;", "    }else{", "", "      if (phi <= 4){", "        theta = (intNormals[i + 2] - 2) * PI_DIV_2;", "      }else{", "        theta = ( (intNormals[i + 2] * 4 / phi) - 2) * PI_DIV_2;", "      }", "", "      phi *= precision * PI_DIV_2;", "      sinPhi = ro * Math.sin(phi);", "", "      nx = sinPhi * Math.cos(theta);", "      ny = sinPhi * Math.sin(theta);", "      nz = ro * Math.cos(phi);", "", "      bz = smooth[i + 1];", "      by = smooth[i] - smooth[i + 2];", "", "      len = Math.sqrt(2 * bz * bz + by * by);", "      if (len > 1e-20){", "        by /= len;", "        bz /= len;", "      }", "", "      normals[i]     = smooth[i]     * nz +", "        (smooth[i + 1] * bz - smooth[i + 2] * by) * ny - bz * nx;", "      normals[i + 1] = smooth[i + 1] * nz -", "        (smooth[i + 2]      + smooth[i]   ) * bz  * ny + by * nx;", "      normals[i + 2] = smooth[i + 2] * nz +", "        (smooth[i]     * by + smooth[i + 1] * bz) * ny + bz * nx;", "    }", "  }", "};", "", "CTM.restoreMap = function(map, count, precision){", "  var delta, value,", "      intMap = new Uint32Array(map.buffer, map.byteOffset, map.length),", "      i = 0, j, len = map.length;", "", "  for (; i < count; ++ i){", "    delta = 0;", "", "    for (j = i; j < len; j += count){", "      value = intMap[j];", "", "      delta += value & 1? -( (value + 1) >> 1): value >> 1;", "", "      map[j] = delta * precision;", "    }", "  }", "};", "", "CTM.calcSmoothNormals = function(indices, vertices){", "  var smooth = new Float32Array(vertices.length),", "      indx, indy, indz, nx, ny, nz,", "      v1x, v1y, v1z, v2x, v2y, v2z, len,", "      i, k;", "", "  for (i = 0, k = indices.length; i < k;){", "    indx = indices[i ++] * 3;", "    indy = indices[i ++] * 3;", "    indz = indices[i ++] * 3;", "", "    v1x = vertices[indy]     - vertices[indx];", "    v2x = vertices[indz]     - vertices[indx];", "    v1y = vertices[indy + 1] - vertices[indx + 1];", "    v2y = vertices[indz + 1] - vertices[indx + 1];", "    v1z = vertices[indy + 2] - vertices[indx + 2];", "    v2z = vertices[indz + 2] - vertices[indx + 2];", "", "    nx = v1y * v2z - v1z * v2y;", "    ny = v1z * v2x - v1x * v2z;", "    nz = v1x * v2y - v1y * v2x;", "", "    len = Math.sqrt(nx * nx + ny * ny + nz * nz);", "    if (len > 1e-10){", "      nx /= len;", "      ny /= len;", "      nz /= len;", "    }", "", "    smooth[indx]     += nx;", "    smooth[indx + 1] += ny;", "    smooth[indx + 2] += nz;", "    smooth[indy]     += nx;", "    smooth[indy + 1] += ny;", "    smooth[indy + 2] += nz;", "    smooth[indz]     += nx;", "    smooth[indz + 1] += ny;", "    smooth[indz + 2] += nz;", "  }", "", "  for (i = 0, k = smooth.length; i < k; i += 3){", "    len = Math.sqrt(smooth[i] * smooth[i] +", "      smooth[i + 1] * smooth[i + 1] +", "      smooth[i + 2] * smooth[i + 2]);", "", "    if(len > 1e-10){", "      smooth[i]     /= len;", "      smooth[i + 1] /= len;", "      smooth[i + 2] /= len;", "    }", "  }", "", "  return smooth;", "};", "", "CTM.isLittleEndian = (function(){", "  var buffer = new ArrayBuffer(2),", "      bytes = new Uint8Array(buffer),", "      ints = new Uint16Array(buffer);", "", "  bytes[0] = 1;", "", "  return ints[0] === 1;", "}());", "", "CTM.InterleavedStream = function(data, count){", "  this.data = new Uint8Array(data.buffer, data.byteOffset, data.byteLength);", "  this.offset = CTM.isLittleEndian? 3: 0;", "  this.count = count * 4;", "  this.len = this.data.length;", "};", "", "CTM.InterleavedStream.prototype.writeByte = function(value){", "  this.data[this.offset] = value;", "", "  this.offset += this.count;", "  if (this.offset >= this.len){", "", "    this.offset -= this.len - 4;", "    if (this.offset >= this.count){", "", "      this.offset -= this.count + (CTM.isLittleEndian? 1: -1);", "    }", "  }", "};", "", "CTM.Stream = function(data){", "  this.data = data;", "  this.chardata = new DataView(data);", "  this.offset = 0;", "};", "", "CTM.Stream.prototype.TWO_POW_MINUS23 = Math.pow(2, -23);", "", "CTM.Stream.prototype.TWO_POW_MINUS126 = Math.pow(2, -126);", "", "CTM.Stream.prototype.readByte = function(){", "  return this.chardata.getUint8(this.offset++);", "};", "", "CTM.Stream.prototype.readInt32 = function(){", "var v = this.chardata.getInt32(this.offset, CTM.isLittleEndian);", "this.offset += 4;", "return v;", "};", "", "CTM.Stream.prototype.readFloat32 = function(){", "var v = this.chardata.getFloat32(this.offset, CTM.isLittleEndian);", "this.offset += 4;", "return v;", "};", "", "CTM.Stream.prototype.readString = function(){", "  var len = this.readInt32();", "", "  this.offset += len;", "", "	var tmp = new Uint8Array(this.data,this.offset - len, len);", "	return String.fromCharCode.apply(null,tmp);", "};", "", "CTM.Stream.prototype.readArrayInt32 = function(array){", "  var i = 0, len = array.length;", "", "  while(i < len){", "    array[i ++] = this.readInt32();", "  }", "", "  return array;", "};", "", "CTM.Stream.prototype.readArrayFloat32 = function(array){", "  var i = 0, len = array.length;", "", "  while(i < len){", "    array[i ++] = this.readFloat32();", "  }", "", "  return array;", "};", "", "self.onmessage = function( event ) {", "var s = Date.now();", "", "	var files = [];", "", "	for ( var i = 0; i < event.data.offsets.length; i ++ ) {", "", "		var stream = new CTM.Stream( event.data.data );", "		stream.offset = event.data.offsets[ i ];", "", "		files[ i ] = new CTM.File( stream );", "", "	}", "", "var e = Date.now();", '	self.postMessage( {"f":files,"t":e-s} );', "", "}"].join("\n"),
    XG.JSONLoader = function (e) {
        XG.Loader.call(this, e),
            this.withCredentials = !1
    }
    ,
    XG.JSONLoader.prototype = Object.create(XG.Loader.prototype),
    XG.JSONLoader.prototype.load = function (e, t, r) {
        this.onLoadStart(),
            this.loadAjaxJSON(this, e, t, r)
    }
    ,
    XG.JSONLoader.prototype.loadAjaxJSON = function (e, t, r, a) {
        void 0 === a && (a = {});
        var i = a.texturePath ? a.texturePath : this.extractUrlBase(t)
            , o = a.mergeMaterials
            , n = a.callbackProgress
            , s = new XMLHttpRequest
            , l = 0;
        s.onreadystatechange = function () {
            if (s.readyState === s.DONE)
                if (200 === s.status || 0 === s.status) {
                    if (s.responseText) {
                        var a = JSON.parse(s.responseText);
                        e.createModel(a, r, i, o)
                    } else
                        console.warn("XG.JSONLoader: [" + t + "] seems to be unreachable or file there is empty");
                    e.onLoadComplete()
                } else
                    console.error("XG.JSONLoader: Couldn't load [" + t + "] [" + s.status + "]");
            else
                s.readyState === s.LOADING ? n && (0 === l && (l = s.getResponseHeader("Content-Length")),
                    n({
                        total: l,
                        loaded: s.responseText.length
                    })) : s.readyState === s.HEADERS_RECEIVED && (l = s.getResponseHeader("Content-Length"))
        }
            ,
            s.open("GET", t, !0),
            s.withCredentials = this.withCredentials,
            s.send(null)
    }
    ,
    XG.JSONLoader.prototype.generateMaterialChunks = function (e, t, r) {
        function a(e, t) {
            return e & 1 << t
        }
        for (var i, o, n, s, l, h, d, u, c, f, p, m, v = [], g = e.faces, S = g.length, x = 0; S > x;) {
            i = g[x++],
                o = a(i, 0),
                n = a(i, 1),
                l = a(i, 2),
                h = a(i, 3),
                d = a(i, 4),
                u = a(i, 5),
                c = a(i, 6),
                f = a(i, 7),
                o ? (p = 2,
                    m = 4) : (p = 1,
                        m = 3),
                x += m,
                n ? (s = g[x++],
                    r && (s = 0)) : s = 0,
                void 0 === v[s] ? v[s] = {
                    nTriangles: p,
                    hasNormals: !1,
                    hasUvs: !1,
                    hasColors: !1,
                    hasIndices: !1,
                    indexOffset: 0,
                    vertexOffset: 0,
                    positionOffset: 0,
                    normalOffset: 0,
                    colorOffset: 0,
                    uvOffset: [],
                    skinWeightOffset: 0,
                    skinIndexOffset: 0,
                    indexMap: {}
                } : v[s].nTriangles += p;
            var G = v[s];
            l && (x += t),
                h && (x += t * m),
                d && (x += 1),
                u && (x += m),
                c && (x += 1),
                f && (x += m),
                (d || u) && (G.hasNormals |= !0),
                (l || h) && (G.hasUvs |= !0),
                (c || f) && (G.hasColors |= !0)
        }
        return v
    }
    ,
    XG.JSONLoader.prototype.generateGeometries = function (e, t, r) {
        for (var a = [], i = 0, o = e.length; o > i; i++) {
            var n = e[i];
            if (void 0 !== n) {
                var s = new XG.Geometry;
                s.numPrimitives = n.nTriangles,
                    s.numVertices = 3 * n.nTriangles;
                var l = Uint16Array;
                if (s.numVertices > 65536 && (l = XG.elementIndexUintAvailable ? Uint32Array : null),
                    null !== l && (s.addIndex("index", l, 3),
                        s.offsets.push({
                            start: 0,
                            index: 0,
                            count: 3 * n.nTriangles
                        }),
                        n.hasIndices = !0),
                    s.addAttribute("position", Float32Array, 3),
                    n.hasUvs && s.addAttribute("uv", Float32Array, 2),
                    n.hasColors && s.addAttribute("color", Float32Array, 3),
                    s.addAttribute("normal", Float32Array, 3),
                    n.hasUvs) {
                    n.uvOffset[0] = 0;
                    for (var h = 1; r > h; h++)
                        s.addAttribute("uv" + (h + 1), Float32Array, 2),
                            n.uvOffset[h] = 0
                }
                if (t.skinWeights && s.addAttribute("skinWeight", Float32Array, 4),
                    t.skinIndices && s.addAttribute("skinIndex", Float32Array, 4),
                    void 0 === t.morphTargets && (t.morphTargets = []),
                    void 0 === t.morphColors && (t.morphColors = []),
                    t.morphTargets.length > 0) {
                    s.addVirtualAttribute("morphTarget0"),
                        s.addVirtualAttribute("morphTarget1"),
                        s.addVirtualAttribute("morphTarget2"),
                        s.addVirtualAttribute("morphTarget3"),
                        s.addVirtualAttribute("morphNormal0"),
                        s.addVirtualAttribute("morphNormal1"),
                        s.addVirtualAttribute("morphNormal2"),
                        s.addVirtualAttribute("morphNormal3");
                    for (var h = 0, d = t.morphTargets.length; d > h; h++) {
                        var u = t.morphTargets[h].name;
                        s.addUnattachedAttribute("mp_" + h, Float32Array, 3),
                            s.addUnattachedAttribute("mn_" + h, Float32Array, 3),
                            s.morphTargets[h] = {
                                name: u,
                                index: s.attributesList.length - 2
                            }
                    }
                }
                if (t.morphColors.length > 0) {
                    for (var h = 0, d = t.morphColors.length; d > h; h++) {
                        {
                            var c = t.morphColors[h]
                                , u = c.name;
                            c.colors
                        }
                        s.addUnattachedAttribute("mc_" + h, Float32Array, 3),
                            s.morphColors[h] = {
                                name: u,
                                index: s.attributesList.length - 1,
                                faceColors: !0
                            }
                    }
                    n.hasColors || (s.addVirtualAttribute("color"),
                        s.virtualAttributes.color.mapped = s.attributesList[s.morphColors[0].index])
                }
                a[i] = s,
                    s.bones = t.bones;
                var f = [];
                t.animations && (f = t.animations),
                    t.animation && f.push(t.animation),
                    s.animations = f
            }
        }
        return a
    }
    ,
    XG.JSONLoader.prototype.fillGeometries = function (e, t, r, a, i) {
        function o(e, t) {
            return e & 1 << t
        }
        function n(e, t, r, a, i) {
            e[t] = r[3 * a] * i,
                e[t + 1] = r[3 * a + 1] * i,
                e[t + 2] = r[3 * a + 2] * i
        }
        function s(e, t, r, a) {
            e[t] = r[3 * a],
                e[t + 1] = r[3 * a + 1],
                e[t + 2] = r[3 * a + 2]
        }
        function l(e, t, r, a, i) {
            ut = e[3 * t],
                ct = e[3 * t + 1],
                ft = e[3 * t + 2],
                pt.set(ut, ct, ft),
                ut = e[3 * r],
                ct = e[3 * r + 1],
                ft = e[3 * r + 2],
                mt.set(ut, ct, ft),
                ut = e[3 * a],
                ct = e[3 * a + 1],
                ft = e[3 * a + 2],
                vt.set(ut, ct, ft),
                gt.sub(vt, mt),
                St.sub(pt, mt),
                gt.crossSelf(St),
                i[3 * t] += xt[0],
                i[3 * t + 1] += xt[1],
                i[3 * t + 2] += xt[2],
                i[3 * r] += xt[0],
                i[3 * r + 1] += xt[1],
                i[3 * r + 2] += xt[2],
                i[3 * a] += xt[0],
                i[3 * a + 1] += xt[1],
                i[3 * a + 2] += xt[2]
        }
        var h, d, u, c, f, p, m, v, g, S, x, G, M, y, w, D, X, C, A, _, T, b, P, L, E, F, R, U, N, I, B, O, k, V, H, z, W, j, q, K, Z, Y, Q, J, $, et, tt = void 0 !== r.scale ? 1 / r.scale : 1, rt = new XG.Color, at = r.faces, it = r.vertices, ot = r.normals, nt = r.colors, st = r.skinWeights, lt = r.skinIndices, ht = new Float32Array(r.vertices.length);
        if (void 0 !== r.morphTargets) {
            var dt = [];
            for ($ = 0,
                et = r.morphTargets.length; et > $; $++)
                dt[$] = new Float32Array(r.vertices.length)
        }
        for (var ut, ct, ft, pt = new XG.Vector3, mt = new XG.Vector3, vt = new XG.Vector3, gt = new XG.Vector3, St = new XG.Vector3, xt = gt.data, Gt = 0, Mt = 0, yt = at.length; yt > Mt;) {
            f = at[Mt++],
                p = o(f, 0),
                m = o(f, 1),
                v = o(f, 2),
                g = o(f, 3),
                S = o(f, 4),
                x = o(f, 5),
                G = o(f, 6),
                M = o(f, 7),
                p ? (T = at[Mt++],
                    b = at[Mt++],
                    P = at[Mt++],
                    L = at[Mt++],
                    Y = 4) : (T = at[Mt++],
                        b = at[Mt++],
                        P = at[Mt++],
                        Y = 3),
                m ? (c = at[Mt++],
                    i && (c = 0)) : c = 0,
                F = t[c],
                E = e[c],
                F.hasIndices && (R = E.attributes.index.array),
                U = E.attributes.position.array,
                F.hasNormals && (N = E.attributes.normal.array),
                F.hasUvs && (I = E.attributes.uv.array),
                F.hasColors && (B = E.attributes.color.array),
                V = F.indexOffset,
                H = F.positionOffset,
                q = F.vertexOffset;
            var wt = F.indexMap;
            if (p ? (F.hasIndices ? (R[V] = q,
                R[V + 1] = q + 1,
                R[V + 2] = q + 3,
                R[V + 3] = q + 1,
                R[V + 4] = q + 2,
                R[V + 5] = q + 3,
                F.positionOffset += 12) : F.positionOffset += 18,
                F.indexOffset += 6,
                F.vertexOffset += 4) : (F.hasIndices && (R[V] = q,
                    R[V + 1] = q + 1,
                    R[V + 2] = q + 2),
                    F.indexOffset += 3,
                    F.vertexOffset += 3,
                    F.positionOffset += 9),
                F.hasIndices) {
                for (n(U, H, it, T, tt),
                    n(U, H + 3, it, b, tt),
                    n(U, H + 6, it, P, tt),
                    wt[H] = T,
                    wt[H + 3] = b,
                    wt[H + 6] = P,
                    l(it, T, b, P, ht),
                    p && (n(U, H + 9, it, L, tt),
                        wt[H + 9] = L),
                    Q = 0,
                    J = r.morphTargets.length; J > Q; Q++) {
                    var Dt = E.attributes["mp_" + Q].array
                        , Xt = r.morphTargets[Q].vertices;
                    n(Dt, H, Xt, T, tt),
                        n(Dt, H + 3, Xt, b, tt),
                        n(Dt, H + 6, Xt, P, tt),
                        l(Xt, T, b, P, dt[Q]),
                        p && n(Dt, H + 9, Xt, L, tt)
                }
                for (Q = 0,
                    J = r.morphColors.length; J > Q; Q++) {
                    var Ct = E.attributes["mc_" + Q].array
                        , At = r.morphColors[Q].colors;
                    s(Ct, H, At, Gt),
                        s(Ct, H + 3, At, Gt),
                        s(Ct, H + 6, At, Gt),
                        p && s(Dt, H + 9, At, Gt)
                }
            } else if (p) {
                for (n(U, H, it, T, tt),
                    n(U, H + 3, it, b, tt),
                    n(U, H + 6, it, L, tt),
                    n(U, H + 9, it, b, tt),
                    n(U, H + 12, it, P, tt),
                    n(U, H + 15, it, L, tt),
                    wt[H] = T,
                    wt[H + 3] = b,
                    wt[H + 6] = L,
                    wt[H + 9] = b,
                    wt[H + 12] = P,
                    wt[H + 15] = L,
                    Q = 0,
                    J = r.morphTargets.length; J > Q; Q++) {
                    var Dt = E.attributes["mp_" + Q].array
                        , Xt = r.morphTargets[Q].vertices;
                    n(Dt, H, Xt, T, tt),
                        n(Dt, H + 3, Xt, b, tt),
                        n(Dt, H + 6, Xt, L, tt),
                        n(Dt, H + 9, Xt, b, tt),
                        n(Dt, H + 12, Xt, P, tt),
                        n(Dt, H + 15, Xt, L, tt)
                }
                for (Q = 0,
                    J = r.morphColors.length; J > Q; Q++) {
                    var Ct = E.attributes["mc_" + Q].array
                        , At = r.morphColors[Q].colors;
                    s(Ct, H, At, Gt),
                        s(Ct, H + 3, At, Gt),
                        s(Ct, H + 6, At, Gt),
                        s(Ct, H + 9, At, Gt),
                        s(Ct, H + 12, At, Gt),
                        s(Ct, H + 15, At, Gt)
                }
            } else {
                for (n(U, H, it, T, tt),
                    n(U, H + 3, it, b, tt),
                    n(U, H + 6, it, P, tt),
                    wt[H] = T,
                    wt[H + 3] = b,
                    wt[H + 6] = P,
                    Q = 0,
                    J = r.morphTargets.length; J > Q; Q++) {
                    var Dt = E.attributes["mp_" + Q].array
                        , Xt = r.morphTargets[Q].vertices;
                    n(Dt, H, Xt, T, tt),
                        n(Dt, H + 3, Xt, b, tt),
                        n(Dt, H + 6, Xt, P, tt)
                }
                for (Q = 0,
                    J = r.morphColors.length; J > Q; Q++) {
                    var Ct = E.attributes["mc_" + Q].array
                        , At = r.morphColors[Q].colors;
                    s(Ct, H, At, Gt),
                        s(Ct, H + 3, At, Gt),
                        s(Ct, H + 6, At, Gt)
                }
            }
            if (r.skinWeights && (O = E.attributes.skinWeight.array,
                K = F.skinWeightOffset,
                O[K] = st[2 * T],
                O[K + 1] = st[2 * T + 1],
                O[K + 2] = 0,
                O[K + 3] = 0,
                O[K + 4] = st[2 * b],
                O[K + 5] = st[2 * b + 1],
                O[K + 6] = 0,
                O[K + 7] = 0,
                O[K + 8] = st[2 * P],
                O[K + 9] = st[2 * P + 1],
                O[K + 10] = 0,
                O[K + 11] = 0,
                p ? (O[K + 12] = st[2 * L],
                    O[K + 13] = st[2 * L + 1],
                    O[K + 14] = 0,
                    O[K + 15] = 0,
                    F.skinWeightOffset += 16) : F.skinWeightOffset += 12),
                r.skinIndices && (k = E.attributes.skinIndex.array,
                    Z = F.skinIndexOffset,
                    k[Z] = lt[2 * T],
                    k[Z + 1] = lt[2 * T + 1],
                    k[Z + 2] = 0,
                    k[Z + 3] = 0,
                    k[Z + 4] = lt[2 * b],
                    k[Z + 5] = lt[2 * b + 1],
                    k[Z + 6] = 0,
                    k[Z + 7] = 0,
                    k[Z + 8] = lt[2 * P],
                    k[Z + 9] = lt[2 * P + 1],
                    k[Z + 10] = 0,
                    k[Z + 11] = 0,
                    p ? (k[Z + 12] = lt[2 * L],
                        k[Z + 13] = lt[2 * L + 1],
                        k[Z + 14] = 0,
                        k[Z + 15] = 0,
                        F.skinIndexOffset += 16) : F.skinIndexOffset += 12),
                v)
                for (Q = 0; a > Q; Q++)
                    for (y = r.uvs[Q],
                        u = at[Mt++],
                        w = y[2 * u],
                        D = y[2 * u + 1],
                        X = 0 === Q ? I : E.attributes["uv" + (Q + 1)].array,
                        $ = 0; Y > $; $++)
                        W = F.uvOffset[Q],
                            X[W] = w,
                            X[W + 1] = D,
                            F.uvOffset[Q] += 2;
            if (g)
                for (Q = 0; a > Q; Q++) {
                    for (y = r.uvs[Q],
                        X = 0 === Q ? I : E.attributes["uv" + (Q + 1)].array,
                        $ = 0; Y > $; $++)
                        W = F.uvOffset[Q],
                            u = at[Mt++],
                            w = y[2 * u],
                            D = y[2 * u + 1],
                            X[W] = w,
                            X[W + 1] = D,
                            F.uvOffset[Q] += 2;
                    if (p && !F.hasIndices) {
                        var _t = F.uvOffset[Q] - 4
                            , Tt = X[_t]
                            , bt = X[_t + 1];
                        X[_t] = w,
                            X[_t + 1] = D,
                            X[_t + 2] = X[_t - 2],
                            X[_t + 3] = X[_t - 1],
                            X[_t + 4] = Tt,
                            X[_t + 5] = bt,
                            X[_t + 6] = w,
                            X[_t + 7] = D,
                            F.uvOffset[Q] += 4
                    }
                }
            if (S)
                for (d = 3 * at[Mt++],
                    C = ot[d++],
                    A = ot[d++],
                    _ = ot[d],
                    $ = 0; Y > $; $++)
                    z = F.normalOffset,
                        N[z] = C,
                        N[z + 1] = A,
                        N[z + 2] = _,
                        F.normalOffset += 3;
            if (x) {
                for (Q = 0; Y > Q; Q++)
                    z = F.normalOffset,
                        d = 3 * at[Mt++],
                        C = ot[d++],
                        A = ot[d++],
                        _ = ot[d],
                        N[z] = C,
                        N[z + 1] = A,
                        N[z + 2] = _,
                        F.normalOffset += 3;
                if (p && !F.hasIndices) {
                    var _t = F.normalOffset - 6
                        , Pt = N[_t]
                        , Lt = N[_t + 1]
                        , Et = N[_t + 2];
                    N[_t] = C,
                        N[_t + 1] = A,
                        N[_t + 2] = _,
                        N[_t + 3] = N[_t - 3],
                        N[_t + 4] = N[_t - 2],
                        N[_t + 5] = N[_t - 1],
                        N[_t + 6] = Pt,
                        N[_t + 7] = Lt,
                        N[_t + 8] = Et,
                        N[_t + 9] = C,
                        N[_t + 10] = A,
                        N[_t + 11] = _,
                        F.normalOffset += 6
                }
            }
            if (G)
                for (j = F.colorOffset,
                    h = at[Mt++],
                    rt.setHex(nt[h]),
                    $ = 0; Y > $; $++)
                    B[j] = rt.r,
                        B[j + 1] = rt.g,
                        B[j + 2] = rt.b,
                        F.colorOffset += 3;
            if (M) {
                for (j = F.colorOffset,
                    Q = 0; Y > Q; Q++)
                    h = at[Mt++],
                        rt.setHex(nt[h]),
                        B[j] = rt.r,
                        B[j + 1] = rt.g,
                        B[j + 2] = rt.b,
                        F.colorOffset += 3;
                if (p && !F.hasIndices) {
                    var _t = F.colorOffset - 6
                        , Pt = B[_t]
                        , Lt = B[_t + 1]
                        , Et = B[_t + 2];
                    B[_t] = C,
                        B[_t + 1] = A,
                        B[_t + 2] = _,
                        B[_t + 3] = B[_t - 3],
                        B[_t + 4] = B[_t - 2],
                        B[_t + 5] = B[_t - 1],
                        B[_t + 6] = Pt,
                        B[_t + 7] = Lt,
                        B[_t + 8] = Et,
                        B[_t + 9] = C,
                        B[_t + 10] = A,
                        B[_t + 11] = _,
                        F.colorOffset += 6
                }
            }
            Gt += 1
        }
        var Ft;
        for (Q = 0,
            J = ht.length; J > Q; Q += 3)
            C = ht[Q],
                A = ht[Q + 1],
                _ = ht[Q + 2],
                Ft = 1 / Math.sqrt(C * C + A * A + _ * _),
                ht[Q] *= Ft,
                ht[Q + 1] *= Ft,
                ht[Q + 2] *= Ft;
        if (void 0 !== r.morphTargets)
            for ($ = 0,
                et = r.morphTargets.length; et > $; $++) {
                var Rt = dt[$];
                for (Q = 0,
                    J = Rt.length; J > Q; Q += 3)
                    C = Rt[Q],
                        A = Rt[Q + 1],
                        _ = Rt[Q + 2],
                        Ft = 1 / Math.sqrt(C * C + A * A + _ * _),
                        Rt[Q] *= Ft,
                        Rt[Q + 1] *= Ft,
                        Rt[Q + 2] *= Ft
            }
        for (Q = 0,
            J = t.length; J > Q; Q++) {
            var Ut = t[Q];
            if (!Ut.hasNormals) {
                E = e[Q],
                    N = E.attributes.normal.array;
                for (Mt in Ut.indexMap) {
                    var Nt = Ut.indexMap[Mt];
                    Mt = parseInt(Mt),
                        N[Mt + 0] = ht[3 * Nt],
                        N[Mt + 1] = ht[3 * Nt + 1],
                        N[Mt + 2] = ht[3 * Nt + 2]
                }
                if (void 0 !== r.morphTargets)
                    for ($ = 0,
                        et = r.morphTargets.length; et > $; $++) {
                        var Rt = dt[$]
                            , It = E.attributes["mn_" + $].array;
                        for (Mt in Ut.indexMap) {
                            var Nt = Ut.indexMap[Mt];
                            Mt = parseInt(Mt),
                                It[Mt + 0] = Rt[3 * Nt],
                                It[Mt + 1] = Rt[3 * Nt + 1],
                                It[Mt + 2] = Rt[3 * Nt + 2]
                        }
                    }
            }
        }
    }
    ,
    XG.JSONLoader.prototype.createModel = function (e, t, r, a) {
        for (var i = 0, o = 0; o < e.uvs.length; o++)
            e.uvs[o].length && i++;
        var n = this.generateMaterialChunks(e, i, a)
            , s = this.generateGeometries(n, e, i);
        this.fillGeometries(s, n, e, i, a);
        var l = this.initMaterials(e.materials, r);
        t(s, l)
    };