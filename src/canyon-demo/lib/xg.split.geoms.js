/* eslint-disable */
import {XG} from "./XG.mod";
console.log("XG.split.geoms");
export {};

XG.Geometry = function() {
    this.id = XG.GeometryIdCount++,
    this.attributes = {},
    this.attributesList = [],
    this.virtualAttributes = {},
    this.virtualAttributesList = [],
    this.numPrimitives = 0,
    this.numVertices = 0,
    this.dynamic = !1,
    this.offsets = [],
    this.boundingBox = null,
    this.boundingSphere = null,
    this.morphTargets = [],
    this.morphColors = []
}
,
XG.Geometry.prototype = {
    constructor: XG.Geometry,
    addIndex: function(e, t, r) {
        var a = new t(this.numPrimitives * r);
        this.addAttributeArray(e, a, r)
    },
    addAttribute: function(e, t, r) {
        var a = new t(this.numVertices * r);
        this.addAttributeArray(e, a, r)
    },
    addVirtualAttribute: function(e) {
        var t = {
            name: e,
            mapped: null
        };
        this.virtualAttributes[e] = t,
        this.virtualAttributesList.push(t)
    },
    addUnattachedAttribute: function(e, t, r) {
        var a = new t(this.numVertices * r)
          , i = {
            name: e,
            itemSize: r,
            numItems: a.length,
            array: a,
            buffer: null,
            type: XG.paramTypedArrayToXG(a),
            typeSize: a.BYTES_PER_ELEMENT,
            needsUpdate: !0,
            attached: !1
        };
        this.attributes[e] = i,
        this.attributesList.push(i)
    },
    addAttributeArray: function(e, t, r) {
        var a = {
            name: e,
            itemSize: r,
            numItems: t.length,
            array: t,
            buffer: null,
            type: XG.paramTypedArrayToXG(t),
            typeSize: t.BYTES_PER_ELEMENT,
            needsUpdate: !0,
            attached: !0
        };
        this.attributes[e] = a,
        this.attributesList.push(a)
    },
    setAttributeValue: function(e, t, r, a) {
        var i = this.attributes[e];
        if (i) {
            if (void 0 === r && (r = 0),
            void 0 === a && (a = i.array.length),
            t instanceof XG.Color || t instanceof XG.Vector2 || t instanceof XG.Vector3 || t instanceof XG.Vector4 || t instanceof XG.Quaternion)
                for (var o = r; a > o; o += i.itemSize)
                    t.copyIntoArray(i.array, o);
            i.needsUpdate = !0
        }
    },
    applyMatrix: function(e) {
        var t, r;
        if (this.attributes.position && (t = this.attributes.position.array),
        this.attributes.normal && (r = this.attributes.normal.array),
        void 0 !== t && (e.multiplyVector3Array(t),
        this.attributes.position.needsUpdate = !0),
        void 0 !== r) {
            var a = new XG.Matrix3;
            a.getInverse(e).transpose(),
            a.multiplyVector3Array(r),
            this.normalizeAttribute("normal"),
            this.attributes.normal.needsUpdate = !0
        }
    },
    computeBoundingBox: function() {
        null === this.boundingBox && (this.boundingBox = new XG.Box3);
        var e = this.attributes.position.array;
        if (e) {
            var t, r, a, i = this.boundingBox, o = i.min.data, n = i.max.data;
            e.length >= 3 && (o[0] = n[0] = e[0],
            o[1] = n[1] = e[1],
            o[2] = n[2] = e[2]);
            for (var s = 3, l = e.length; l > s; s += 3)
                t = e[s],
                r = e[s + 1],
                a = e[s + 2],
                t < o[0] ? o[0] = t : t > n[0] && (n[0] = t),
                r < o[1] ? o[1] = r : r > n[1] && (n[1] = r),
                a < o[2] ? o[2] = a : a > n[2] && (n[2] = a)
        }
        (void 0 === e || 0 === e.length) && (this.boundingBox.min.set(0, 0, 0),
        this.boundingBox.max.set(0, 0, 0))
    },
    computeBoundingSphere: function() {
        null === this.boundingSphere && (this.boundingSphere = new XG.Sphere);
        var e = this.attributes.position.array;
        if (e) {
            for (var t, r, a, i, o = 0, n = 0, s = e.length; s > n; n += 3)
                r = e[n],
                a = e[n + 1],
                i = e[n + 2],
                t = r * r + a * a + i * i,
                t > o && (o = t);
            this.boundingSphere.radius = Math.sqrt(o)
        }
    },
    computeVertexNormals: function() {
        this.computeNormals("position", "normal")
    },
    computeNormals: function(e, t) {
        if (this.attributes[e]) {
            var r, a, i, o, n = this.attributes[e].array.length;
            if (void 0 === this.attributes[t])
                this.addAttributeArray(t, new Float32Array(n), 3);
            else
                for (r = 0,
                a = this.attributes[t].array.length; a > r; r++)
                    this.attributes[t].array[r] = 0;
            var s, l, h, d, u, c, f = this.attributes[e].array, p = this.attributes[t].array, m = new XG.Vector3, v = new XG.Vector3, g = new XG.Vector3, S = new XG.Vector3, x = new XG.Vector3, G = S.data;
            if (this.attributes.index) {
                var M = this.attributes.index.array
                  , y = this.offsets;
                for (i = 0,
                o = y.length; o > i; ++i) {
                    var w = y[i].start
                      , D = y[i].count
                      , X = y[i].index;
                    for (r = w,
                    a = w + D; a > r; r += 3)
                        s = X + M[r],
                        l = X + M[r + 1],
                        h = X + M[r + 2],
                        d = f[3 * s],
                        u = f[3 * s + 1],
                        c = f[3 * s + 2],
                        m.set(d, u, c),
                        d = f[3 * l],
                        u = f[3 * l + 1],
                        c = f[3 * l + 2],
                        v.set(d, u, c),
                        d = f[3 * h],
                        u = f[3 * h + 1],
                        c = f[3 * h + 2],
                        g.set(d, u, c),
                        S.sub(g, v),
                        x.sub(m, v),
                        S.crossSelf(x),
                        p[3 * s] += G[0],
                        p[3 * s + 1] += G[1],
                        p[3 * s + 2] += G[2],
                        p[3 * l] += G[0],
                        p[3 * l + 1] += G[1],
                        p[3 * l + 2] += G[2],
                        p[3 * h] += G[0],
                        p[3 * h + 1] += G[1],
                        p[3 * h + 2] += G[2]
                }
            } else
                for (r = 0,
                a = f.length; a > r; r += 9)
                    d = f[r],
                    u = f[r + 1],
                    c = f[r + 2],
                    m.set(d, u, c),
                    d = f[r + 3],
                    u = f[r + 4],
                    c = f[r + 5],
                    v.set(d, u, c),
                    d = f[r + 6],
                    u = f[r + 7],
                    c = f[r + 8],
                    g.set(d, u, c),
                    S.sub(g, v),
                    x.sub(m, v),
                    S.crossSelf(x),
                    p[r] = G[0],
                    p[r + 1] = G[1],
                    p[r + 2] = G[2],
                    p[r + 3] = G[0],
                    p[r + 4] = G[1],
                    p[r + 5] = G[2],
                    p[r + 6] = G[0],
                    p[r + 7] = G[1],
                    p[r + 8] = G[2];
            this.normalizeAttribute(t),
            this.attributes[t].needsUpdate = !0
        }
    },
    normalizeAttribute: function(e, t, r) {
        var a = this.attributes[e];
        if (a) {
            var i = a.array;
            void 0 === t && (t = 0),
            void 0 === r && (r = i.length);
            for (var o, n, s, l, h = t; r > h; h += 3)
                o = i[h],
                n = i[h + 1],
                s = i[h + 2],
                l = 1 / Math.sqrt(o * o + n * n + s * s),
                i[h] *= l,
                i[h + 1] *= l,
                i[h + 2] *= l
        }
    },
    scaleAttribute: function(e, t, r, a, i, o) {
        var n = this.attributes[e];
        if (n) {
            var s = n.array
              , l = n.itemSize;
            void 0 === i && (i = 0),
            void 0 === o && (o = s.length);
            for (var h = i; o > h; h += l)
                s[h] *= t,
                l > 1 && void 0 !== r && (s[h + 1] *= r),
                l > 2 && void 0 !== a && (s[h + 2] *= a)
        }
    },
    computeMorphNormals: function() {
        for (var e = 0, t = this.morphTargets.length; t > e; e++) {
            var r = "mp_" + e
              , a = "mn_" + e;
            this.computeNormals(r, a)
        }
    },
    computeTangents: function() {
        function e(e, t, r) {
            u = a[3 * e],
            c = a[3 * e + 1],
            f = a[3 * e + 2],
            p = a[3 * t],
            m = a[3 * t + 1],
            v = a[3 * t + 2],
            g = a[3 * r],
            S = a[3 * r + 1],
            x = a[3 * r + 2],
            G = o[2 * e],
            M = o[2 * e + 1],
            y = o[2 * t],
            w = o[2 * t + 1],
            D = o[2 * r],
            X = o[2 * r + 1],
            C = p - u,
            A = g - u,
            _ = m - c,
            T = S - c,
            b = v - f,
            P = x - f,
            L = y - G,
            E = D - G,
            F = w - M,
            R = X - M,
            U = 1 / (L * R - E * F),
            z.set((R * C - F * A) * U, (R * _ - F * T) * U, (R * b - F * P) * U),
            W.set((L * A - E * C) * U, (L * T - E * _) * U, (L * P - E * b) * U),
            l[e].addSelf(z),
            l[t].addSelf(z),
            l[r].addSelf(z),
            h[e].addSelf(W),
            h[t].addSelf(W),
            h[r].addSelf(W)
        }
        function t(e) {
            at[0] = i[3 * e],
            at[1] = i[3 * e + 1],
            at[2] = i[3 * e + 2],
            rt.copy(tt),
            Q = l[e],
            $.copy(Q),
            $.subSelf(tt.multiplyScalar(tt.dot(Q))).normalize(),
            et.cross(rt, Q),
            J = et.dot(h[e]),
            Y = 0 > J ? -1 : 1,
            s[4 * e] = it[0],
            s[4 * e + 1] = it[1],
            s[4 * e + 2] = it[2],
            s[4 * e + 3] = Y
        }
        if (void 0 === this.attributes.index || void 0 === this.attributes.position || void 0 === this.attributes.normal || void 0 === this.attributes.uv)
            return void console.warn("Missing required attributes (index, position, normal or uv) in Geometry.computeTangents()");
        var r = this.attributes.index.array
          , a = this.attributes.position.array
          , i = this.attributes.normal.array
          , o = this.attributes.uv.array
          , n = a.length / 3;
        void 0 === this.attributes.tangent && this.addAttributeArray("tangent", new Float32Array(4 * n), 4);
        for (var s = this.attributes.tangent.array, l = [], h = [], d = 0; n > d; d++)
            l[d] = new XG.Vector3,
            h[d] = new XG.Vector3;
        var u, c, f, p, m, v, g, S, x, G, M, y, w, D, X, C, A, _, T, b, P, L, E, F, R, U, N, I, B, O, k, V, H, z = new XG.Vector3, W = new XG.Vector3, j = this.offsets;
        for (B = 0,
        O = j.length; O > B; ++B) {
            var q = j[B].start
              , K = j[B].count
              , Z = j[B].index;
            for (N = q,
            I = q + K; I > N; N += 3)
                k = Z + r[N],
                V = Z + r[N + 1],
                H = Z + r[N + 2],
                e(k, V, H)
        }
        var Y, Q, J, $ = new XG.Vector3, et = new XG.Vector3, tt = new XG.Vector3, rt = new XG.Vector3, at = tt.data, it = $.data;
        for (B = 0,
        O = j.length; O > B; ++B) {
            var q = j[B].start
              , K = j[B].count
              , Z = j[B].index;
            for (N = q,
            I = q + K; I > N; N += 3)
                k = Z + r[N],
                V = Z + r[N + 1],
                H = Z + r[N + 2],
                t(k),
                t(V),
                t(H)
        }
        this.attributes.tangent.needsUpdate = !0
    },
    mergeBatch: function(e, t) {
        e.length !== t.length && console.warn("XG.Geometry.mergeBatch: geometries and transforms arrays don't have the same sizes");
        var r = Math.min(e.length, t.length)
          , a = e.slice(0)
          , i = t.slice(0);
        0 !== this.attributesList.length && (a.unshift(this),
        i.unshift(new XG.Matrix4));
        for (var o = {}, n = 0, s = 0, l = 0; r > l; l++) {
            for (var h = a[l], d = 0, u = h.attributesList.length; u > d; d++) {
                var c = h.attributesList[d]
                  , f = c.name
                  , p = c.type
                  , m = c.array
                  , v = c.itemSize;
                void 0 === o[f] && (o[f] = {
                    size: 0,
                    type: p,
                    array: null,
                    offset: 0,
                    itemSize: v
                }),
                o[f].size += m.length
            }
            n += h.numVertices,
            s += h.numPrimitives
        }
        for (var f in o) {
            var c = o[f]
              , g = XG.paramXGToTypedArray(c.type);
            "index" === f && n > 65535 && (XG.elementIndexUintAvailable ? g = Uint32Array : console.warn("XG.Geometry.mergeBatch: too many vertices for new merged indexed geometry")),
            c.array = new g(c.size)
        }
        for (var S = 0, l = 0; r > l; l++) {
            for (var h = a[l], x = i[l], d = 0, u = h.attributesList.length; u > d; d++) {
                var c = h.attributesList[d]
                  , f = c.name
                  , p = c.type
                  , m = c.array
                  , G = o[f]
                  , M = G.array
                  , y = G.offset;
                if ("index" === f && G.type === XG.UnsignedIntType && p === XG.UnsignedShortType)
                    for (var w = 0, D = m.length; D > w; w++)
                        M[y + w] = m[w];
                else
                    M.set(m, y);
                var X = y
                  , C = y + m.length;
                if ("position" === f && x.multiplyVector3Array(M, X, C),
                "normal" === f) {
                    var A = new XG.Matrix3;
                    A.getInverse(x).transpose(),
                    A.multiplyVector3Array(X, C),
                    this.normalizeAttribute("normal", X, C)
                }
                if ("index" === f)
                    for (var w = X; C > w; w++)
                        M[w] += S;
                G.offset += m.length
            }
            S += h.attributes.position.array.length / 3
        }
        if (0 === this.attributesList.length) {
            for (var f in o) {
                var c = o[f];
                this.addAttributeArray(f, c.array, c.itemSize)
            }
            this.offsets[0] = {
                start: 0,
                index: 0,
                count: 3 * s
            }
        } else {
            for (var d = 0, u = this.attributesList.length; u > d; d++) {
                var _ = this.attributesList[d]
                  , f = _.name
                  , c = o[f];
                _.array = c.array,
                _.numItems = c.array.length,
                _.needsUpdate = !0
            }
            this.offsets[0].count = 3 * s
        }
        this.numVertices = n,
        this.numPrimitives = s
    },
    merge: function(e, t) {
        if (this.numVertices += e.numVertices,
        this.numPrimitives += e.numPrimitives,
        0 === this.attributesList.length) {
            this.attributes = {};
            for (var r = 0, a = e.attributesList.length; a > r; r++) {
                var i = e.attributesList[r]
                  , o = i.name
                  , n = i.array
                  , s = i.itemSize
                  , l = i.type
                  , h = XG.paramXGToTypedArray(i.type)
                  , d = new h(n);
                this.addAttributeArray(o, d, s)
            }
            this.offsets = [];
            var u = e.offsets;
            for (r = 0,
            a = u.length; a > r; r++) {
                var c = u[r].start
                  , f = u[r].index
                  , p = u[r].count;
                this.offsets[r] = {
                    start: c,
                    index: f,
                    count: p
                }
            }
            return void this.applyMatrix(t)
        }
        var m = this.attributes.position.array.length / 3
          , v = e.attributes.position.array.length / 3
          , g = Uint16Array;
        m + v > 65535 && this.attributes.index && (XG.elementIndexUintAvailable ? g = Uint32Array : console.warn("XG.Geometry.merge: too many vertices for new merged indexed geometry"));
        for (var S = this.attributes.position ? m : 0, x = 0, r = 0, a = this.attributesList.length; a > r; r++) {
            var G = this.attributesList[r]
              , o = G.name
              , n = G.array
              , l = G.type
              , s = G.itemSize
              , M = e.attributes[o]
              , y = M.array;
            if (void 0 !== M)
                if (M.itemSize === s && M.type === l || "index" === o && M.itemSize === s) {
                    var w = n.length
                      , D = n.length + y.length
                      , h = XG.paramXGToTypedArray(l);
                    if ("index" === o && h !== g) {
                        for (var X = new g(D), C = 0; w > C; C++)
                            X[C] = n[C];
                        for (C = w; D > C; C++)
                            X[C] = y[C - w];
                        G.type = XG.paramTypedArrayToXG(X),
                        G.typeSize = X.BYTES_PER_ELEMENT
                    } else {
                        var X = new h(D);
                        X.set(n, 0),
                        X.set(y, w)
                    }
                    if ("index" === o) {
                        x = y.length / 3;
                        for (var C = w; D > C; C++)
                            X[C] += S
                    }
                    if (t && ("position" === o && t.multiplyVector3Array(X, w),
                    "normal" === o)) {
                        var A = new XG.Matrix3;
                        A.getInverse(t).transpose(),
                        A.multiplyVector3Array(X, w),
                        this.normalizeAttribute("normal", w)
                    }
                    G.array = X,
                    G.numItems = D,
                    G.needsUpdate = !0
                } else
                    console.warn("XG.Geometry.merge: incompatible attribute [" + o + "]");
            else
                console.warn("XG.Geometry.merge: missing attribute [" + o + "]")
        }
        this.offsets.length > 0 && (this.offsets[0].count += 3 * x)
    }
},
XG.GeometryIdCount = 0,
XG.PlaneGeometry = function(e, t) {
    XG.Geometry.call(this),
    this.width = e,
    this.height = t,
    this.numPrimitives = 2,
    this.numVertices = 4,
    this.addIndex("index", Uint16Array, 3),
    this.addAttribute("position", Float32Array, 3),
    this.addAttribute("normal", Float32Array, 3),
    this.addAttribute("uv", Float32Array, 2);
    var r = this.attributes.index.array
      , a = this.attributes.position.array
      , i = this.attributes.normal.array
      , o = this.attributes.uv.array
      , n = .5 * this.width
      , s = .5 * this.height;
    a[0] = -n,
    a[1] = -s,
    a[2] = 0,
    a[3] = n,
    a[4] = -s,
    a[5] = 0,
    a[6] = n,
    a[7] = s,
    a[8] = 0,
    a[9] = -n,
    a[10] = s,
    a[11] = 0,
    i[0] = 0,
    i[1] = 0,
    i[2] = 1,
    i[3] = 0,
    i[4] = 0,
    i[5] = 1,
    i[6] = 0,
    i[7] = 0,
    i[8] = 1,
    i[9] = 0,
    i[10] = 0,
    i[11] = 1,
    o[0] = 0,
    o[1] = 0,
    o[2] = 1,
    o[3] = 0,
    o[4] = 1,
    o[5] = 1,
    o[6] = 0,
    o[7] = 1,
    r[0] = 0,
    r[1] = 1,
    r[2] = 3,
    r[3] = 1,
    r[4] = 2,
    r[5] = 3,
    this.offsets.push({
        start: 0,
        index: 0,
        count: r.length
    })
}
,
XG.PlaneGeometry.prototype = Object.create(XG.Geometry.prototype),
XG.TriangleGeometry = function(e, t) {
    XG.Geometry.call(this),
    this.numPrimitives = 1,
    this.numVertices = 3,
    this.addAttribute("position", Float32Array, 3),
    this.addAttribute("uv", Float32Array, 2);
    var r = this.attributes.position.array
      , a = this.attributes.uv.array;
    r[0] = e[0][0],
    r[1] = e[0][1],
    r[2] = e[0][2],
    r[3] = e[1][0],
    r[4] = e[1][1],
    r[5] = e[1][2],
    r[6] = e[2][0],
    r[7] = e[2][1],
    r[8] = e[2][2],
    a[0] = t[0][0],
    a[1] = t[0][1],
    a[2] = t[1][0],
    a[3] = t[1][1],
    a[4] = t[2][0],
    a[5] = t[2][1]
}
,
XG.TriangleGeometry.prototype = Object.create(XG.Geometry.prototype),
XG.HeightfieldGeometry = function(e, t, r, a, i) {
    XG.Geometry.call(this),
    this.width = e,
    this.length = t,
    this.widthSegments = r || 1,
    this.lengthSegments = a || 1,
    this.numPrimitives = this.widthSegments * this.lengthSegments * 2,
    this.numVertices = (this.widthSegments + 1) * (this.lengthSegments + 1);
    var o = Uint16Array;
    this.numVertices > 65536 && (XG.elementIndexUintAvailable ? o = Uint32Array : console.warn("XG.HeightfieldGeometry: too many vertices for 16 bit indices")),
    this.addIndex("index", o, 3),
    this.addAttribute("position", Float32Array, 3),
    this.addAttribute("normal", Float32Array, 3),
    this.addAttribute("uv", Float32Array, 2);
    for (var n = this.attributes.index.array, s = this.attributes.position.array, l = (this.attributes.normal.array,
    this.attributes.uv.array), h = .5 * this.width, d = .5 * this.length, u = this.width / this.widthSegments, c = this.length / this.lengthSegments, f = 0, p = 0, m = 0, v = 0; v < this.lengthSegments + 1; v++)
        for (var g = 0; g < this.widthSegments + 1; g++) {
            var S = g * u - h
              , x = v * c - d
              , G = 0;
            void 0 !== i && (G = i[m],
            m += 1),
            s[f] = S,
            s[f + 1] = G,
            s[f + 2] = x,
            f += 3;
            var M = g / this.widthSegments
              , y = v / this.lengthSegments;
            l[p] = M,
            l[p + 1] = y,
            p += 2
        }
    for (var w = 0, D = this.widthSegments + 1, v = 0; v < this.lengthSegments; v++)
        for (var g = 0; g < this.widthSegments; g++) {
            var X = g + D * v
              , C = g + D * (v + 1)
              , A = g + 1 + D * (v + 1)
              , _ = g + 1 + D * v;
            n[w] = X,
            n[w + 1] = C,
            n[w + 2] = _,
            n[w + 3] = C,
            n[w + 4] = A,
            n[w + 5] = _,
            w += 6
        }
    this.offsets.push({
        start: 0,
        index: 0,
        count: n.length
    }),
    this.computeVertexNormals()
}
,
XG.HeightfieldGeometry.prototype = Object.create(XG.Geometry.prototype),
XG.BoxGeometry = function(e, t, r) {
    XG.Geometry.call(this),
    this.width = e,
    this.height = t,
    this.depth = r,
    this.numPrimitives = 12,
    this.numVertices = 24,
    this.addIndex("index", Uint16Array, 3),
    this.addAttribute("position", Float32Array, 3),
    this.addAttribute("normal", Float32Array, 3),
    this.addAttribute("uv", Float32Array, 2);
    var a = this.attributes.index.array
      , i = this.attributes.position.array
      , o = this.attributes.normal.array
      , n = this.attributes.uv.array
      , s = this.width / 2
      , l = this.height / 2
      , h = this.depth / 2
      , d = 0
      , u = 0
      , c = 0
      , f = 0
      , p = function(e, t, r, s, l, h, p, m, v, g, S, x, G, M, y) {
        i[d] = s,
        i[d + 1] = l,
        i[d + 2] = h,
        i[d + 3] = p,
        i[d + 4] = m,
        i[d + 5] = v,
        i[d + 6] = g,
        i[d + 7] = S,
        i[d + 8] = x,
        i[d + 9] = G,
        i[d + 10] = M,
        i[d + 11] = y,
        o[d] = e,
        o[d + 1] = t,
        o[d + 2] = r,
        o[d + 3] = e,
        o[d + 4] = t,
        o[d + 5] = r,
        o[d + 6] = e,
        o[d + 7] = t,
        o[d + 8] = r,
        o[d + 9] = e,
        o[d + 10] = t,
        o[d + 11] = r,
        n[u] = 0,
        n[u + 1] = 0,
        n[u + 2] = 1,
        n[u + 3] = 0,
        n[u + 4] = 1,
        n[u + 5] = 1,
        n[u + 6] = 0,
        n[u + 7] = 1,
        a[c] = f,
        a[c + 1] = f + 1,
        a[c + 2] = f + 3,
        a[c + 3] = f + 1,
        a[c + 4] = f + 2,
        a[c + 5] = f + 3,
        d += 12,
        u += 8,
        c += 6,
        f += 4
    };
    p(1, 0, 0, s, -l, h, s, -l, -h, s, l, -h, s, l, h),
    p(-1, 0, 0, -s, -l, -h, -s, -l, h, -s, l, h, -s, l, -h),
    p(0, 1, 0, -s, l, h, s, l, h, s, l, -h, -s, l, -h),
    p(0, -1, 0, s, -l, h, -s, -l, h, -s, -l, -h, s, -l, -h),
    p(0, 0, 1, -s, -l, h, s, -l, h, s, l, h, -s, l, h),
    p(0, 0, -1, s, -l, -h, -s, -l, -h, -s, l, -h, s, l, -h),
    this.offsets.push({
        start: 0,
        index: 0,
        count: a.length
    })
}
,
XG.BoxGeometry.prototype = Object.create(XG.Geometry.prototype),
XG.SphereGeometry = function(e, t, r, a, i, o, n) {
    XG.Geometry.call(this),
    this.radius = e || 50,
    this.widthSegments = Math.max(3, Math.floor(t) || 8),
    this.heightSegments = Math.max(2, Math.floor(r) || 6),
    a = void 0 !== a ? a : 0,
    i = void 0 !== i ? i : 2 * Math.PI,
    o = void 0 !== o ? o : 0,
    n = void 0 !== n ? n : Math.PI,
    this.numPrimitives = this.heightSegments * this.widthSegments * 2,
    this.numVertices = (this.heightSegments + 1) * (this.widthSegments + 1),
    this.addIndex("index", Uint16Array, 3),
    this.addAttribute("position", Float32Array, 3),
    this.addAttribute("normal", Float32Array, 3),
    this.addAttribute("uv", Float32Array, 2);
    var s, l, h = this.attributes.index.array, d = this.attributes.position.array, u = this.attributes.normal.array, c = this.attributes.uv.array, f = 0, p = 0, m = new XG.Vector3;
    for (l = 0; l <= this.heightSegments; l++)
        for (s = 0; s <= this.widthSegments; s++) {
            var v = s / this.widthSegments
              , g = l / this.heightSegments
              , S = -this.radius * Math.cos(a + v * i) * Math.sin(o + g * n)
              , x = this.radius * Math.cos(o + g * n)
              , G = this.radius * Math.sin(a + v * i) * Math.sin(o + g * n);
            d[f] = S,
            d[f + 1] = x,
            d[f + 2] = G,
            m.set(S, x, G).normalize(),
            u[f] = m.data[0],
            u[f + 1] = m.data[1],
            u[f + 2] = m.data[2],
            f += 3,
            c[p] = v,
            c[p + 1] = 1 - g,
            p += 2
        }
    for (f = 0,
    l = 0; l < this.heightSegments; l++)
        for (s = 0; s < this.widthSegments; s++) {
            var M = l * (this.widthSegments + 1) + (s + 1)
              , y = l * (this.widthSegments + 1) + s
              , w = (l + 1) * (this.widthSegments + 1) + s
              , D = (l + 1) * (this.widthSegments + 1) + (s + 1);
            h[f] = M,
            h[f + 1] = y,
            h[f + 2] = D,
            h[f + 3] = y,
            h[f + 4] = w,
            h[f + 5] = D,
            f += 6
        }
    this.offsets.push({
        start: 0,
        index: 0,
        count: h.length
    }),
    this.boundingSphere = new XG.Sphere(new XG.Vector3,e)
}
,
XG.SphereGeometry.prototype = Object.create(XG.Geometry.prototype),
XG.CylinderGeometry = function(e, t, r, a, i, o) {
    XG.Geometry.call(this),
    e = void 0 !== e ? e : 20,
    t = void 0 !== t ? t : 20,
    r = void 0 !== r ? r : 100;
    var n = r / 2
      , s = a || 8
      , l = i || 1
      , h = e > 0 && !o
      , d = t > 0 && !o;
    this.numPrimitives = l * s * 2 + s * (1 * h + 1 * d),
    this.numVertices = (l + 1) * (s + 1) + (2 * s + 1) * (1 * h + 1 * d),
    this.addIndex("index", Uint16Array, 3),
    this.addAttribute("position", Float32Array, 3),
    this.addAttribute("normal", Float32Array, 3),
    this.addAttribute("uv", Float32Array, 2);
    var u, c, f = this.attributes.index.array, p = this.attributes.position.array, m = this.attributes.normal.array, v = this.attributes.uv.array, g = 0, S = 0, x = 0;
    for (c = 0; l >= c; c++) {
        var G = c / l
          , M = G * (t - e) + e;
        for (u = 0; s >= u; u++) {
            var y = u / s
              , w = M * Math.sin(y * Math.PI * 2)
              , D = -G * r + n
              , X = M * Math.cos(y * Math.PI * 2);
            p[g] = w,
            p[g + 1] = D,
            p[g + 2] = X,
            g += 3,
            v[x] = y,
            v[x + 1] = 1 - G,
            x += 2
        }
    }
    var C, A, _, T, b, P, L, E, F = (t - e) / r, R = new XG.Vector3, U = new XG.Vector3;
    for (S = 0,
    u = 0; s > u; u++)
        for (0 !== e ? (L = u,
        E = u + 1) : (L = s + 1 + u,
        E = s + 1 + (u + 1)),
        L *= 3,
        E *= 3,
        C = p[L],
        A = p[L + 1],
        _ = p[L + 2],
        T = p[E],
        b = p[E + 1],
        P = p[E + 2],
        R.set(C, A, _),
        U.set(T, b, P),
        R.setY(Math.sqrt(R.data[0] * R.data[0] + R.data[2] * R.data[2]) * F).normalize(),
        U.setY(Math.sqrt(U.data[0] * U.data[0] + U.data[2] * U.data[2]) * F).normalize(),
        c = 0; l > c; c++) {
            var N = c * (s + 1) + u
              , I = (c + 1) * (s + 1) + u
              , B = (c + 1) * (s + 1) + (u + 1)
              , O = c * (s + 1) + (u + 1);
            f[S] = N,
            f[S + 1] = I,
            f[S + 2] = O,
            f[S + 3] = I,
            f[S + 4] = B,
            f[S + 5] = O,
            S += 6,
            m[3 * N] = R.data[0],
            m[3 * N + 1] = R.data[1],
            m[3 * N + 2] = R.data[2],
            m[3 * I] = R.data[0],
            m[3 * I + 1] = R.data[1],
            m[3 * I + 2] = R.data[2],
            m[3 * B] = U.data[0],
            m[3 * B + 1] = U.data[1],
            m[3 * B + 2] = U.data[2],
            m[3 * O] = U.data[0],
            m[3 * O + 1] = U.data[1],
            m[3 * O + 2] = U.data[2]
        }
    if (!o && e > 0) {
        var B = g / 3;
        for (p[g] = 0,
        p[g + 1] = n,
        p[g + 2] = 0,
        m[g] = 0,
        m[g + 1] = 1,
        m[g + 2] = 0,
        g += 3,
        v[x] = .5,
        v[x + 1] = .5,
        x += 2,
        u = 0; s > u; u++) {
            var N = g / 3
              , I = N + 1;
            C = 3 * u,
            T = 3 * (u + 1),
            p[g] = p[C],
            p[g + 1] = p[C + 1],
            p[g + 2] = p[C + 2],
            p[g + 3] = p[T],
            p[g + 4] = p[T + 1],
            p[g + 5] = p[T + 2],
            m[g] = 0,
            m[g + 1] = 1,
            m[g + 2] = 0,
            m[g + 3] = 0,
            m[g + 4] = 1,
            m[g + 5] = 0,
            g += 6,
            f[S] = N,
            f[S + 1] = I,
            f[S + 2] = B,
            S += 3;
            var k = u / s
              , V = (u + 1) / s;
            v[x] = k,
            v[x + 1] = 1,
            v[x + 2] = V,
            v[x + 3] = 1,
            x += 4
        }
    }
    if (!o && t > 0) {
        var B = g / 3;
        for (p[g] = 0,
        p[g + 1] = -n,
        p[g + 2] = 0,
        m[g] = 0,
        m[g + 1] = -1,
        m[g + 2] = 0,
        g += 3,
        v[x] = .5,
        v[x + 1] = .5,
        x += 2,
        u = 0; s > u; u++) {
            var N = g / 3
              , I = N + 1;
            C = 3 * (u + 1 + c * (s + 1)),
            T = 3 * (u + c * (s + 1)),
            p[g] = p[C],
            p[g + 1] = p[C + 1],
            p[g + 2] = p[C + 2],
            p[g + 3] = p[T],
            p[g + 4] = p[T + 1],
            p[g + 5] = p[T + 2],
            m[g] = 0,
            m[g + 1] = -1,
            m[g + 2] = 0,
            m[g + 3] = 0,
            m[g + 4] = -1,
            m[g + 5] = 0,
            g += 6,
            f[S] = N,
            f[S + 1] = I,
            f[S + 2] = B,
            S += 3;
            var k = u / s
              , V = (u + 1) / s;
            v[x] = k,
            v[x + 1] = 0,
            v[x + 2] = V,
            v[x + 3] = 0,
            x += 4
        }
    }
    this.offsets.push({
        start: 0,
        index: 0,
        count: f.length
    })
}
,
XG.CylinderGeometry.prototype = Object.create(XG.Geometry.prototype),
XG.CapsuleGeometry = function(e, t, r) {
    XG.Geometry.call(this);
    var a = new XG.CylinderGeometry(e,e,t,r,1,!0)
      , i = new XG.SphereGeometry(e,r,.5 * r,0,2 * Math.PI,0,.5 * Math.PI)
      , o = new XG.Vector3(0,.5 * t,0)
      , n = new XG.Vector3(0,.5 * -t,0)
      , s = new XG.Matrix4;
    s.makeTranslation(o);
    var l = new XG.Matrix4;
    l.makeRotationX(Math.PI);
    var h = new XG.Matrix4;
    h.makeTranslation(n),
    h.multiplySelf(l),
    a.merge(i, s),
    a.merge(i, h),
    a.computeBoundingSphere(),
    this.attributes = a.attributes,
    this.attributesList = a.attributesList,
    this.virtualAttributes = a.virtualAttributes,
    this.virtualAttributesList = a.virtualAttributesList,
    this.numPrimitives = a.numPrimitives,
    this.numVertices = a.numVertices,
    this.offsets = a.offsets,
    this.boundingBox = a.boundingBox,
    this.boundingSphere = a.boundingSphere
}
,
XG.CapsuleGeometry.prototype = Object.create(XG.Geometry.prototype),
XG.RandomGeometry = function(e) {
    XG.Geometry.call(this),
    void 0 === e && (e = {}),
    this.shape = void 0 !== e.shape ? e.shape : "sphere",
    this.customCallback = void 0 !== e.callback ? e.callback : function() {}
    ,
    this.radius = void 0 !== e.radius ? e.radius : 1,
    this.width = void 0 !== e.width ? e.width : 1,
    this.height = void 0 !== e.height ? e.height : 1,
    this.depth = void 0 !== e.depth ? e.depth : 1,
    this.useSeed = void 0 !== e.useSeed ? e.useSeed : !1,
    this.seed = void 0 !== e.seed ? e.seed : Math.random(),
    this.numPrimitives = 0,
    this.numVertices = void 0 !== e.vertices ? e.vertices : 1e3,
    this.addAttribute("position", Float32Array, 3),
    this.refresh(this.seed)
}
,
XG.RandomGeometry.prototype = Object.create(XG.Geometry.prototype),
XG.RandomGeometry.prototype.refresh = function(e) {
    this.seed = e;
    var t = this.attributes.position.array
      , r = this.radius
      , a = this.width
      , i = this.height
      , o = this.depth;
    if (this.useSeed) {
        Math.seedrandom(this.seed);
        var n = Math.srandom
    } else
        var n = Math.random;
    var s, l = function(e) {
        var t = 2 * n() - 1
          , a = n() * Math.PI * 2
          , i = Math.sqrt(1 - t * t);
        e.x = r * i * Math.cos(a),
        e.y = r * i * Math.sin(a),
        e.z = r * t
    }, h = function(e) {
        for (var t = 0, a = .5, i = c; i; a *= .5,
        i >>= 1)
            1 & i && (t += a);
        t = 2 * t - 1;
        var o = (c + .5) / f
          , n = 2 * o * Math.PI
          , s = Math.sqrt(1 - t * t);
        e.x = r * s * Math.cos(n),
        e.y = r * s * Math.sin(n),
        e.z = r * t,
        c += 1
    }, d = function(e) {
        var t = (n() - .5) * r
          , a = (n() - .5) * r
          , i = (n() - .5) * r
          , o = n() * r
          , s = 1 / Math.sqrt(t * t + a * a + i * i);
        e.x = o * t * s,
        e.y = o * a * s,
        e.z = o * i * s
    }, u = function(e) {
        e.x = (n() - .5) * a,
        e.y = (n() - .5) * i,
        e.z = (n() - .5) * o
    };
    "sphereSurface" === this.shape ? s = l : "sphereHammersley" === this.shape ? s = h : "sphere" === this.shape ? s = d : "box" === this.shape ? s = u : "custom" === this.shape && (s = this.customCallback);
    for (var c = 0, f = this.numVertices, p = 0, m = {
        x: 0,
        y: 0,
        z: 0
    }, v = 0, g = this.numVertices; g > v; v++)
        s(m),
        t[p] = m.x,
        t[p + 1] = m.y,
        t[p + 2] = m.z,
        p += 3;
    this.attributes.position.needsUpdate = !0
}
,
XG.SpriteGeometry = function(e) {
    XG.Geometry.call(this),
    this.numSprites = e,
    this.numPrimitives = 2 * e,
    this.numVertices = 4 * e;
    var t = Uint16Array;
    this.numVertices > 65536 && (t = XG.elementIndexUintAvailable ? Uint32Array : null),
    null === t && console.error("XG.SpriteGeometry: 32 bit indices not supported (geometry has", e, "sprites)"),
    this.addIndex("index", t, 3),
    this.addAttribute("position", Float32Array, 3),
    this.addAttribute("offset", Float32Array, 3),
    this.addAttribute("color", Float32Array, 3),
    this.addAttribute("uv", Float32Array, 2),
    this.addAttribute("scale", Float32Array, 2);
    for (var r = this.attributes.index.array, a = this.attributes.position.array, i = this.attributes.offset.array, o = this.attributes.color.array, n = this.attributes.uv.array, s = this.attributes.scale.array, l = 0, h = 0, d = 0, u = 0, c = function() {
        var e = 0
          , t = 0
          , c = 0
          , f = 1
          , p = 1
          , m = 1
          , v = 1
          , g = 1
          , S = 0
          , x = 0
          , G = 1
          , M = 0
          , y = 1
          , w = 1
          , D = 0
          , X = 1;
        a[l] = -.5,
        a[l + 1] = -.5,
        a[l + 2] = 0,
        a[l + 3] = .5,
        a[l + 4] = -.5,
        a[l + 5] = 0,
        a[l + 6] = .5,
        a[l + 7] = .5,
        a[l + 8] = 0,
        a[l + 9] = -.5,
        a[l + 10] = .5,
        a[l + 11] = 0,
        i[l] = e,
        i[l + 1] = t,
        i[l + 2] = c,
        i[l + 3] = e,
        i[l + 4] = t,
        i[l + 5] = c,
        i[l + 6] = e,
        i[l + 7] = t,
        i[l + 8] = c,
        i[l + 9] = e,
        i[l + 10] = t,
        i[l + 11] = c,
        o[l] = f,
        o[l + 1] = p,
        o[l + 2] = m,
        o[l + 3] = f,
        o[l + 4] = p,
        o[l + 5] = m,
        o[l + 6] = f,
        o[l + 7] = p,
        o[l + 8] = m,
        o[l + 9] = f,
        o[l + 10] = p,
        o[l + 11] = m,
        s[u] = v,
        s[u + 1] = g,
        s[u + 2] = v,
        s[u + 3] = g,
        s[u + 4] = v,
        s[u + 5] = g,
        s[u + 6] = v,
        s[u + 7] = g,
        n[u] = S,
        n[u + 1] = x,
        n[u + 2] = G,
        n[u + 3] = M,
        n[u + 4] = y,
        n[u + 5] = w,
        n[u + 6] = D,
        n[u + 7] = X,
        r[d] = h,
        r[d + 1] = h + 1,
        r[d + 2] = h + 2,
        r[d + 3] = h,
        r[d + 4] = h + 2,
        r[d + 5] = h + 3,
        l += 12,
        u += 8,
        d += 6,
        h += 4
    }, f = 0; f < this.numSprites; f++)
        c();
    this.offsets.push({
        start: 0,
        index: 0,
        count: r.length
    })
}
,
XG.SpriteGeometry.prototype = Object.create(XG.Geometry.prototype),
XG.SpriteGeometry.prototype.setSpritePosition = function(e, t, r, a) {
    var i = this.attributes.offset.array
      , o = 12 * e;
    i[o] = t,
    i[o + 1] = r,
    i[o + 2] = a,
    i[o + 3] = t,
    i[o + 4] = r,
    i[o + 5] = a,
    i[o + 6] = t,
    i[o + 7] = r,
    i[o + 8] = a,
    i[o + 9] = t,
    i[o + 10] = r,
    i[o + 11] = a
}
,
XG.SpriteGeometry.prototype.setSpriteColor = function(e, t, r, a) {
    var i = this.attributes.color.array
      , o = 12 * e;
    i[o] = t,
    i[o + 1] = r,
    i[o + 2] = a,
    i[o + 3] = t,
    i[o + 4] = r,
    i[o + 5] = a,
    i[o + 6] = t,
    i[o + 7] = r,
    i[o + 8] = a,
    i[o + 9] = t,
    i[o + 10] = r,
    i[o + 11] = a
}
,
XG.SpriteGeometry.prototype.setSpriteScale = function(e, t, r) {
    var a = this.attributes.scale.array
      , i = 8 * e;
    a[i] = t,
    a[i + 1] = r,
    a[i + 2] = t,
    a[i + 3] = r,
    a[i + 4] = t,
    a[i + 5] = r,
    a[i + 6] = t,
    a[i + 7] = r
}
,
XG.SpriteGeometry.prototype.setSpriteUV = function(e, t, r, a, i, o, n, s, l) {
    var h = this.attributes.uv.array
      , d = 8 * e;
    h[d] = t,
    h[d + 1] = r,
    h[d + 2] = o,
    h[d + 3] = n,
    h[d + 4] = s,
    h[d + 5] = l,
    h[d + 6] = a,
    h[d + 7] = i
}
,
XG.SpriteGeometry.prototype.computeBoundingSphere = function() {
    null === this.boundingSphere && (this.boundingSphere = new XG.Sphere);
    var e = this.attributes.position.array
      , t = this.attributes.offset.array
      , r = this.attributes.scale.array;
    if (e) {
        for (var a, i, o, n, s, l, h, d, u, c, f, p, m = 0, v = 0, g = 0, S = e.length; S > v; v += 3,
        g += 2)
            s = e[v],
            l = e[v + 1],
            h = e[v + 2],
            d = t[v],
            u = t[v + 1],
            c = t[v + 2],
            f = r[g],
            p = r[g + 1],
            i = s * f + d,
            o = l * p + u,
            n = h + c,
            a = i * i + o * o + n * n,
            a > m && (m = a);
        this.boundingSphere.radius = Math.sqrt(m)
    }
}
,
XG.SpriteGeometry.prototype.setSpriteTexture = function(e, t, r) {
    var a = r.width
      , i = r.height
      , o = (r.base,
    t.width)
      , n = t.height
      , s = t.x
      , l = t.y
      , h = s / a
      , d = (i - l) / i
      , u = (s + o) / a
      , c = (i - (l + n)) / i
      , f = (s + o) / a
      , p = (i - l) / i
      , m = s / a
      , v = (i - (l + n)) / i
      , g = o
      , S = n
      , x = this.attributes.scale.array
      , G = 8 * e
      , M = x[G]
      , y = x[G + 1];
    M = g * M,
    y = S * y,
    this.setSpriteUV(e, m, v, h, d, u, c, f, p),
    this.setSpriteScale(e, M, y)
}
,
XG.SpriteGeometry.prototype.setText = function(e, t, r, a, i, o) {
    void 0 === i && (i = {});
    for (var n = void 0 !== i.wordWrap ? i.wordWrap : !0, s = void 0 !== i.charWrap ? i.charWrap : !1, l = i.font, h = i.lineLength, d = i.lineHeight, u = i.fontSize, c = Math.min(e.length, this.numSprites), f = d * l.base * u, p = {
        width: l.width,
        height: l.height,
        base: l.base
    }, m = function(e) {
        return " " === e || "	" === e || "\n" === e || "\r" === e || "\f" === e || "" === e || null === e
    }, v = function(t, r) {
        for (var a = r, i = t, o = e[i], n = e[i + 1]; c > i && !m(o); ) {
            var s = o.charCodeAt(0)
              , h = l.chars[s]
              , d = m(n) || void 0 === n;
            if (void 0 === h)
                a += g;
            else {
                var f = h.xadvance * u
                  , p = h.xoffset * u;
                if (d) {
                    var v = h.width * u;
                    a += p + v
                } else
                    a += p + f
            }
            i += 1,
            o = e[i],
            n = e[i + 1]
        }
        return a
    }, g = l.base, S = 0, x = 0, G = !0, M = null, y = 1 / 0, w = 1 / 0, D = -1 / 0, X = -1 / 0, C = 0; c > C; C++) {
        var A = e[C];
        if ("\n" !== A) {
            var _ = A.charCodeAt(0)
              , T = l.chars[_];
            if (void 0 !== T) {
                if (n && (G = m(M) && !m(A))) {
                    var b = v(C, S);
                    b > h && (x -= f,
                    S = 0)
                }
                var P = T.width * u
                  , L = T.height * u
                  , E = T.xadvance * u
                  , F = T.xoffset * u
                  , R = T.yoffset * u;
                if (s) {
                    var U = S + F + P;
                    U > h && (x -= f,
                    S = 0)
                }
                var N = t + .5 * P + S + F
                  , I = r + .5 * L + x + R - L
                  , B = a;
                this.setSpriteScale(C, u, u),
                this.setSpritePosition(C, N, I, B),
                this.setSpriteTexture(C, T, p);
                var O = S + F
                  , k = O + P
                  , V = x + R
                  , H = V - L;
                y > O && (y = O),
                k > D && (D = k),
                w > V && (w = V),
                H > X && (X = H),
                S += E,
                M = A
            } else
                S += g * u,
                M = A,
                this.setSpriteScale(C, 0, 0)
        } else
            x -= f,
            S = 0,
            M = A,
            this.setSpriteScale(C, 0, 0)
    }
    return void 0 === o && (o = {
        width: 0,
        height: 0,
        minx: 1 / 0,
        maxx: -1 / 0,
        miny: 1 / 0,
        maxy: -1 / 0
    }),
    o.width = D - y,
    o.height = X - w,
    o.minx = y,
    o.miny = w,
    o.maxx = D,
    o.maxy = X,
    o
};

XG.Plane = function(e, t) {
    this.normal = void 0 !== e ? e.clone() : XG.Vector3.xAxis.clone(),
    this.constant = void 0 !== t ? t : 0
}
,
XG.Plane.prototype = {
    constructor: XG.Plane,
    set: function(e, t) {
        return this.normal.copy(e),
        this.constant = t,
        this
    },
    setComponents: function(e, t, a, r) {
        return this.normal.set(e, t, a),
        this.constant = r,
        this
    },
    setFromNormalAndCoplanarPoint: function(e, t) {
        return this.normal.copy(e),
        this.constant = -t.dot(this.normal),
        this
    },
    setFromCoplanarPoints: function() {
        var e = new XG.Vector3
          , t = new XG.Vector3;
        return function(a, r, i) {
            var o = e.sub(i, r).crossSelf(t.sub(a, r)).normalize();
            return this.setFromNormalAndCoplanarPoint(o, a),
            this
        }
    }(),
    intersectLine: function() {
        var e = new XG.Vector3;
        return function(t, a, r) {
            var i = r || new XG.Vector3
              , o = e.sub(a, t)
              , n = this.normal.dot(o);
            if (0 === n)
                return 0 === this.distanceToPoint(t) ? i.copy(t) : void 0;
            var s = -(t.dot(this.normal) + this.constant) / n;
            return i.copy(o).multiplyScalar(s).addSelf(t)
        }
    }(),
    intersectLineSegment: function() {
        var e = new XG.Vector3;
        return function(t, a, r) {
            var i = r || new XG.Vector3
              , o = e.sub(a, t)
              , n = this.normal.dot(o);
            if (0 === n)
                return 0 === this.distanceToPoint(t) ? i.copy(t) : void 0;
            var s = -(t.dot(this.normal) + this.constant) / n;
            return s < 0 || s > 1 ? void 0 : i.copy(o).multiplyScalar(s).addSelf(t)
        }
    }(),
    copy: function(e) {
        return this.normal.copy(e.normal),
        this.constant = e.constant,
        this
    },
    normalize: function() {
        var e = 1 / this.normal.length();
        return this.normal.multiplyScalar(e),
        this.constant *= e,
        this
    },
    distanceToPoint: function(e) {
        return this.normal.dot(e) + this.constant
    },
    coplanarPoint: function(e) {
        var t = e || new XG.Vector3;
        return t.copy(this.normal),
        t.multiplyScalar(-this.constant),
        t
    },
    applyMatrix4: function(e, t) {
        var a = XG.Plane.__v1
          , r = XG.Plane.__v2;
        t = t || XG.Plane.__m1.getNormalMatrix(e);
        var i = a.copy(this.normal);
        t.multiplyVector3(i);
        var o = this.coplanarPoint(r);
        return e.multiplyVector3(o),
        this.setFromNormalAndCoplanarPoint(i, o),
        this
    },
    clone: function() {
        return (new XG.Plane).copy(this)
    }
},
XG.Plane.__v1 = new XG.Vector3,
XG.Plane.__v2 = new XG.Vector3,
XG.Plane.__m1 = new XG.Matrix3,
XG.Box3 = function(e, t) {
    this.min = void 0 !== e ? e.clone() : new XG.Vector3(1 / 0,1 / 0,1 / 0),
    this.max = void 0 !== t ? t.clone() : new XG.Vector3(-1 / 0,-1 / 0,-1 / 0)
}
,
XG.Box3.prototype = {
    constructor: XG.Box3,
    set: function(e, t) {
        return this.min.copy(e),
        this.max.copy(t),
        this
    },
    copy: function(e) {
        return this.min.copy(e.min),
        this.max.copy(e.max),
        this
    },
    add: function(e) {
        this.min.minSelf(e.min),
        this.max.maxSelf(e.max)
    },
    clone: function() {
        return (new XG.Box3).copy(this)
    }
},
XG.Sphere = function(e, t) {
    this.center = void 0 === e ? new XG.Vector3 : e.clone(),
    this.radius = void 0 === t ? 0 : t
}
,
XG.Sphere.prototype = {
    constructor: XG.Sphere,
    set: function(e, t) {
        return this.center.copy(e),
        this.radius = t,
        this
    },
    copy: function(e) {
        return this.center.copy(e.center),
        this.radius = e.radius,
        this
    },
    containsPoint: function(e) {
        return e.distanceToSquared(this.center) <= this.radius * this.radius
    },
    distanceToPoint: function(e) {
        return e.distanceTo(this.center) - this.radius
    },
    clone: function() {
        return (new XG.Sphere).copy(this)
    }
}