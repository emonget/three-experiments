/* eslint-disable */
import * as THREE from "three"
import {XG} from "./XG.mod";
console.log("XG.split.renderers")

XG.ForwardRenderer = function (e) {
    function t() {
        for (var e = 0, t = wr.length; t > e; e++) {
            var r = wr[e];
            !Gr[r] && yr[r] && (_t.enableVertexAttribArray(r),
                void 0 === Gr[r] && Mr.push(r),
                Gr[r] = !0)
        }
        for (var e = 0, t = Mr.length; t > e; e++) {
            var r = Mr[e];
            Gr[r] && !yr[r] && (_t.disableVertexAttribArray(r),
                Gr[r] = !1)
        }
    }
    function r(e) {
        yr[e] || (yr[e] = !0,
            wr.push(e))
    }
    function a() {
        for (var e = 0, t = wr.length; t > e; e++) {
            var r = wr[e];
            yr[r] = !1
        }
        wr.length = 0
    }
    function i(e, t) {
        return e.z !== t.z ? t.z - e.z : t.id - e.id
    }
    function o(e, t) {
        return t[0] - e[0]
    }
    function n(e, t, r) {
        if (e.length)
            for (var a = 0, i = e.length; i > a; a++)
                Kt = null,
                    Jt = null,
                    ar = -1,
                    hr = -1,
                    dr = -1,
                    tr = -1,
                    rr = -1,
                    Qt = -1,
                    Yt = -1,
                    Er = !0,
                    e[a].render(t, r, Sr, xr),
                    Kt = null,
                    Jt = null,
                    ar = -1,
                    hr = -1,
                    dr = -1,
                    tr = -1,
                    rr = -1,
                    Qt = -1,
                    Yt = -1,
                    Er = !0
    }
    function s(e, t, r, a, i, o, n, s) {
        var l, h, d, u;
        t ? (h = e.length - 1,
            d = -1,
            u = -1) : (h = 0,
                d = e.length,
                u = 1);
        for (var c, f = h; f !== d; f += u)
            l = e[f],
                l.render && (c = l[r],
                    c && c.visible !== !1 && c.enabled !== !1 && (s && Wt.setBlending(c.blending, c.blendEquation, c.blendSrcColor, c.blendDstColor, c.blendSrcAlpha, c.blendDstAlpha),
                        Wt.setDepthTest(c.depthTest),
                        Wt.setDepthWrite(c.depthWrite),
                        Wt.setPolygonOffset(c.polygonOffset, c.polygonOffsetFactor, c.polygonOffsetUnits),
                        Wt.setMaterialFaces(c),
                        Wt.setProgram(a, i, o, n, c, l.object, l.geometry),
                        Wt.renderGeometry(c, l.geometry, l.object)))
    }
    function l(e, t, r, a, i, o, n) {
        for (var s, l, h, d = 0, u = e.length; u > d; d++)
            s = e[d],
                l = s.object,
                s.render && (h = s[t],
                    h && h.visible !== !1 && h.enabled !== !1 && (n && Wt.setBlending(h.blending, h.blendEquation, h.blendSrcColor, h.blendDstColor, h.blendSrcAlpha, h.blendDstAlpha),
                        Wt.setDepthTest(h.depthTest),
                        Wt.setDepthWrite(h.depthWrite),
                        Wt.setPolygonOffset(h.polygonOffset, h.polygonOffsetFactor, h.polygonOffsetUnits),
                        Wt.setProgram(r, a, i, o, h, l, null),
                        Wt.renderImmediateObject(r, a, i, h, l)))
    }
    function h(e) {
        var t = e.object
            , r = e.index
            , a = t.materials[r];
        a && (a.transparent ? (e.transparent = a,
            e.opaque = null) : (e.opaque = a,
                e.transparent = null))
    }
    function d(e) {
        var t = e.object
            , r = e.index
            , a = t.materials[r];
        a && (a.transparent ? (e.transparent = a,
            e.opaque = null) : (e.opaque = a,
                e.transparent = null))
    }
    function u(e, t) {
        var r;
        if (!e.__webglInit && (e.__webglInit = !0,
            e._modelViewMatrix = new XG.Matrix4,
            e._normalMatrix = new XG.Matrix3,
            e instanceof XG.Mesh || e instanceof XG.Particles))
            for (var a = 0, i = e.geometries.length; i > a; a++)
                r = e.geometries[a],
                    Sa(r);
        if (!e.__webglActive) {
            if (e instanceof XG.Mesh || e instanceof XG.Particles)
                for (var a = 0, i = e.geometries.length; i > a; a++)
                    r = e.geometries[a],
                        c(t.__webglObjects, r, e, a);
            else
                (e instanceof XG.ImmediateRenderObject || e.immediateRenderCallback) && f(t.__webglObjectsImmediate, e);
            e.__webglActive = !0
        }
    }
    function c(e, t, r, a) {
        e.push({
            render: !1,
            index: a,
            geometry: t,
            object: r,
            opaque: null,
            transparent: null,
            z: 0,
            id: 0
        })
    }
    function f(e, t) {
        e.push({
            render: !1,
            index: 0,
            object: t,
            opaque: null,
            transparent: null,
            z: 0,
            id: 0
        })
    }
    function p(e) {
        var t = e.geometries;
        if (e instanceof XG.Mesh || e instanceof XG.Particles)
            for (var r = 0, a = t.length; a > r; r++)
                xa(t[r])
    }
    function m(e, t) {
        e instanceof XG.Mesh || e instanceof XG.Particles ? v(t.__webglObjects, e) : (e instanceof XG.ImmediateRenderObject || e.immediateRenderCallback) && v(t.__webglObjectsImmediate, e),
            e.__webglActive = !1
    }
    function v(e, t) {
        for (var r = e.length - 1; r >= 0; r--)
            e[r].object === t && e.splice(r, 1)
    }
    function g(e, t) {
        e.uniforms = XG.UniformsUtils.clone(t.uniforms),
            e.vertexShader = t.vertexShader,
            e.fragmentShader = t.fragmentShader
    }
    function S(e, t) {
        var r = t.color;
        if (Wt.gammaInput ? e.diffuse.value.setRGBAGamma(r, t.opacity) : e.diffuse.value.setRGBA(r, t.opacity),
            t instanceof XG.EmissiveMaterial || t instanceof XG.DynamicParticleMaterial) {
            var a = e.diffuse.value.data
                , i = t.intensity;
            a[0] *= i,
                a[1] *= i,
                a[2] *= i
        }
        e.map.value = t.map,
            e.lightMap.value = t.lightMap;
        var o;
        if (t.map ? o = t.map : t.specularMap ? o = t.specularMap : t.glossMap ? o = t.glossMap : t.normalGlossMap ? o = t.normalGlossMap : t.normalMap ? o = t.normalMap : t.bumpMap && (o = t.bumpMap),
            void 0 !== o) {
            var n = o.offset
                , s = o.repeat;
            e.offsetRepeat.value.set(n.data[0], n.data[1], s.data[0], s.data[1])
        }
        e.brightness.value = Wt.brightness,
            e.whitePoint.value = Wt.whitePoint
    }
    function x(e, t, r) {
        e.particleSize.value = t.particleSize,
            e.screenWidth.value = Sr,
            t instanceof XG.DynamicParticleMaterial && (e.time.value = t.time,
                e.timeRange.value = t.timeRange,
                e.timeOffset.value = t.timeOffset,
                e.numFrames.value = t.numFrames,
                e.frameDuration.value = t.frameDuration,
                e.cameraNearFar.value.set(r.near, r.far),
                e.additiveFactor.value = t.additiveFactor)
    }
    function G(e, t, r) {
        e.fogColor.value = t.color,
            t instanceof XG.LinearFog ? e.fogNearFar.value.set(t.near, t.far) : t instanceof XG.ExponentialFog ? e.fogDensity.value = t.density : t instanceof XG.AtmosphericFog && (e.fogStartStrength.value.set(t.start, t.strength),
                e.cameraNearFar.value.set(r.near, r.far))
    }
    function M(e, t) {
        e.fogHeight.value = t.height,
            e.fogVisibilityDistance.value = t.visibilityDistance,
            e.fogFadeSpeed.value = t.fadeSpeed,
            e.fogShallowDepthColor.value = t.shallowDepthColor,
            e.fogDeepDepthColor.value = t.deepDepthColor,
            e.fogRgbExtinctionDistance.value = t.rgbExtinctionDistance
    }
    function y(e, t) {
        var r = t.specular;
        Wt.gammaInput ? e.specular.value.setRGBAGamma(r, t.shininess) : e.specular.value.setRGBA(r, t.shininess),
            t.specularMap && (e.specularMap.value = t.specularMap),
            t.glossMap && (e.glossMap.value = t.glossMap),
            t.bumpMap && (e.bumpMap.value = t.bumpMap,
                e.bumpScale.value = t.bumpScale),
            (t.normalMap || t.normalGlossMap) && (e.normalMap.value = t.normalGlossMap ? t.normalGlossMap : t.normalMap,
                e.normalScale.value.copy(t.normalScale)),
            t.bumpDetailMap && (e.bumpDetailMap.value = t.bumpDetailMap),
            t.normalDetailMap && (e.normalDetailMap.value = t.normalDetailMap),
            (t.bumpDetailMap || t.normalDetailMap) && e.detailRepeatScale.value.set(t.detailRepeat.x, t.detailRepeat.y, t.detailScale),
            t.wrapAround && (e.wrapRGB.value = t.wrapRGB),
            t.parallax && (e.parallaxScale.value = t.parallaxScale)
    }
    function w(e, t) {
        e.directionalLightPositionVS && (e.directionalLightPositionVS.value = t.directional.positionsFull),
            e.directionalLightColor.value = t.directional.colors,
            e.directionalLightDirectionVS.value = t.directional.positionsNorm,
            e.directionalLightPars.value = t.directional.pars,
            e.pointLightColor.value = t.point.colors,
            e.pointLightPositionVS.value = t.point.positions,
            e.pointLightDistance.value = t.point.distances,
            e.sphereLightColor.value = t.sphere.colors,
            e.sphereLightPositionVS.value = t.sphere.positions,
            e.sphereLightPars.value = t.sphere.pars,
            e.tubeLightColor.value = t.tube.colors,
            e.tubeLightPosition0VS.value = t.tube.positions0,
            e.tubeLightPosition1VS.value = t.tube.positions1,
            e.tubeLightPars.value = t.tube.pars,
            e.spotLightColor.value = t.spot.colors,
            e.spotLightPositionVS.value = t.spot.positions,
            e.spotLightDirectionVS.value = t.spot.directions,
            e.spotLightPars.value = t.spot.pars,
            e.hemisphereLightSkyColor.value = t.hemi.skyColors,
            e.hemisphereLightGroundColor.value = t.hemi.groundColors,
            e.hemisphereLightDirectionVS.value = t.hemi.positions,
            e.areaLightColor.value = t.area.colors,
            e.areaLightPosition.value = t.area.positions,
            e.areaLightNormal.value = t.area.normals,
            e.areaLightRight.value = t.area.rights,
            e.areaLightUp.value = t.area.ups,
            e.areaLightPars.value = t.area.pars,
            e.areaLightAttenuation.value = t.area.attenuations,
            e.areaLightTexture.value = t.area.textures,
            e.imageLightTextureDiffuse.value = t.image.texturesDiffuse,
            e.imageLightTextureSpecular.value = t.image.texturesSpecular,
            e.imageLightTextureMip.value = t.image.texturesMip,
            e.imageLightPars.value = t.image.pars,
            e.imageLightPositionWS.value = t.image.positions,
            e.imageLightSize.value = t.image.sizes
    }
    function D(e, t, r, a, i) {
        e.useDepthTexture && jr && Wt.shadowMapUseDepthTextures && (e = e.depthTexture),
            a.shadowMap.value[i] = e,
            a.shadowMatrix.value[i] = t;
        var o = Math.sqrt(r.shadowDarkness)
            , n = r.properties.shadowMapPars;
        n.setZ(o),
            n.setW(r.shadowBias),
            a.shadowMapPars.value[i] = n
    }
    function X(e, t) {
        for (var r = 0, a = 0, i = t.length; i > a; a++) {
            var o = t[a];
            if (o.castShadow) {
                if (o instanceof XG.SpotLight || o instanceof XG.AreaLight || (o instanceof XG.DirectionalLight || o instanceof XG.DayLight || o instanceof XG.DayLightCube) && !o.shadowCascade) {
                    var n = o.properties
                        , s = n.shadowMap
                        , l = n.shadowMatrixForward;
                    if (s instanceof Array)
                        for (var h = 0, d = s.length; d > h; h++)
                            D(s[h], l[h], o, e, r),
                                r++;
                    else
                        D(s, l, o, e, r),
                            r++
                }
                if (o instanceof XG.SphereLight) {
                    var n = o.properties
                        , s = n.shadowMap
                        , l = n.shadowMatrixForward;
                    if (s instanceof Array) {
                        var h = o.forwardShadowSide;
                        D(s[h], l[h], o, e, r)
                    } else
                        D(s, l, o, e, r);
                    r++
                }
            }
        }
    }
    function C(e, t) {
        e.modelViewMatrix && _t.uniformMatrix4fv(e.modelViewMatrix, !1, t._modelViewMatrix.elements),
            e.normalMatrix && _t.uniformMatrix3fv(e.normalMatrix, !1, t._normalMatrix.elements),
            e.modelMatrix && _t.uniformMatrix4fv(e.modelMatrix, !1, t.matrixWorld.elements)
    }
    function A() {
        var e = $t;
        return e >= Ur && console.warn("XG:ForwardRenderer: trying to use " + (e + 1) + " texture units while this GPU supports only " + Ur),
            $t += 1,
            e
    }
    function _(e) {
        for (var t, r, a, i, o, n, s, l, h, d, u = 0, c = e.length; c > u; u++)
            if (t = e[u],
                r = t[0],
                o = t[1],
                i = r.type,
                a = r.value,
                "i" === i)
                _t.uniform1i(o, a);
            else if ("f" === i)
                _t.uniform1f(o, a);
            else if ("v2" === i)
                _t.uniform2fv(o, a.data);
            else if ("v3" === i)
                _t.uniform3fv(o, a.data);
            else if ("v4" === i)
                _t.uniform4fv(o, a.data);
            else if ("c" === i)
                _t.uniform3f(o, a.r, a.g, a.b);
            else if ("iv1" === i)
                _t.uniform1iv(o, a);
            else if ("iv2" === i)
                _t.uniform2iv(o, a);
            else if ("iv3" === i)
                _t.uniform3iv(o, a);
            else if ("fv1" === i)
                _t.uniform1fv(o, a);
            else if ("fv2" === i)
                _t.uniform2fv(o, a);
            else if ("fv3" === i)
                _t.uniform3fv(o, a);
            else if ("fv4" === i)
                _t.uniform4fv(o, a);
            else if ("v2v" === i) {
                for (void 0 === r._array && (r._array = new Float32Array(2 * a.length)),
                    l = 0,
                    h = a.length; h > l; l++)
                    d = 2 * l,
                        r._array.set(a[l].data, d);
                _t.uniform2fv(o, r._array)
            } else if ("v3v" === i) {
                for (void 0 === r._array && (r._array = new Float32Array(3 * a.length)),
                    l = 0,
                    h = a.length; h > l; l++)
                    d = 3 * l,
                        r._array.set(a[l].data, d);
                _t.uniform3fv(o, r._array)
            } else if ("v4v" === i) {
                for (void 0 === r._array && (r._array = new Float32Array(4 * a.length)),
                    l = 0,
                    h = a.length; h > l; l++)
                    d = 4 * l,
                        r._array.set(a[l].data, d);
                _t.uniform4fv(o, r._array)
            } else if ("m4" === i)
                _t.uniformMatrix4fv(o, !1, a.elements);
            else if ("m4v" === i) {
                for (void 0 === r._array && (r._array = new Float32Array(16 * a.length)),
                    l = 0,
                    h = a.length; h > l; l++)
                    a[l].flattenToArrayOffset(r._array, 16 * l);
                _t.uniformMatrix4fv(o, !1, r._array)
            } else if ("t" === i) {
                if (n = a,
                    s = A(),
                    _t.uniform1i(o, s),
                    !n)
                    continue;
                n.image instanceof Array ? K(n, s) : n instanceof XG.RenderTargetCube ? Z(n, s) : Wt.setTexture(n, s)
            } else if ("tv" === i) {
                for (void 0 === r._array && (r._array = []),
                    l = 0,
                    h = r.value.length; h > l; l++)
                    r._array[l] = A();
                for (_t.uniform1iv(o, r._array),
                    l = 0,
                    h = r.value.length; h > l; l++)
                    n = r.value[l],
                        s = r._array[l],
                        n && (n.image instanceof Array ? K(n, s) : n instanceof XG.RenderTargetCube ? Z(n, s) : Wt.setTexture(n, s))
            }
    }
    function T(e, t) {
        e._modelViewMatrix.multiply(t.matrixWorldInverse, e.matrixWorld),
            e._normalMatrix.getNormalMatrix(e._modelViewMatrix)
    }
    function b(e, t, r, a) {
        var i = r.r * a
            , o = r.g * a
            , n = r.b * a;
        Wt.gammaInput && (i *= i,
            o *= o,
            n *= n),
            e[t] = i,
            e[t + 1] = o,
            e[t + 2] = n
    }
    function P(e, t, r) {
        var a = r.data;
        e[t] = a[0],
            e[t + 1] = a[1],
            e[t + 2] = a[2]
    }
    function L(e, t, r, a) {
        var i = r.data;
        e[t] = i[0],
            e[t + 1] = i[1],
            e[t + 2] = i[2],
            e[t + 3] = a
    }
    function E(e, t, r, a) {
        e[t] = r,
            e[t + 1] = a
    }
    function F(e, t, r, a, i) {
        e[t] = r,
            e[t + 1] = a,
            e[t + 2] = i
    }
    function R(e, t, r, a, i, o) {
        e[t] = r,
            e[t + 1] = a,
            e[t + 2] = i,
            e[t + 3] = o
    }
    function U(e, t) {
        var r, a, i, o, n, s, l, h = Fr, d = h.directional.colors, u = h.directional.positionsNorm, c = h.directional.positionsFull, f = h.directional.pars, p = h.point.colors, m = h.point.positions, v = h.point.distances, g = h.sphere.colors, S = h.sphere.positions, x = h.sphere.pars, G = h.tube.colors, M = h.tube.positions0, y = h.tube.positions1, w = h.tube.pars, D = h.spot.colors, X = h.spot.positions, C = h.spot.directions, A = h.spot.pars, _ = h.hemi.skyColors, T = h.hemi.groundColors, U = h.hemi.positions, N = h.area.colors, I = h.area.positions, B = h.area.normals, O = h.area.rights, k = h.area.ups, V = h.area.pars, H = h.area.attenuations, z = h.area.textures, W = h.image.pars, j = h.image.texturesDiffuse, q = h.image.texturesSpecular, K = h.image.texturesMip, Z = h.image.positions, Y = h.image.sizes, Q = 0, J = 0, $ = 0, et = 0, tt = 0, rt = 0, at = 0, it = 0, ot = 0, nt = 0, st = 0, lt = 0, ht = 0, dt = 0, ut = 0, ct = 0, ft = 999999, pt = 0, mt = 0, vt = [], gt = [], St = [], xt = [], Gt = t.matrixWorldInverse;
        for (r = 0,
            a = e.length; a > r; r++)
            if (i = e[r],
                i.onlyShadow)
                i instanceof XG.DirectionalLight || i instanceof XG.DayLight || i instanceof XG.DayLightCube ? i.castShadow && vt.push(i) : i instanceof XG.SpotLight ? i.castShadow && gt.push(i) : i instanceof XG.AreaLight ? i.castShadow && St.push(i) : i instanceof XG.SphereLight && i.castShadow && xt.push(i);
            else {
                if (o = i.color,
                    n = i.intensity,
                    s = i.distance,
                    l = i.matrixWorld,
                    i instanceof XG.DirectionalLight) {
                    if (ot += 1,
                        !i.visible)
                        continue;
                    if (Tr.copy(l.getPosition()),
                        Tr.subSelf(i.target.matrixWorld.getPosition()),
                        Tr.normalize(),
                        Gt.rotateAxis(Tr),
                        0 === Tr.data[0] && 0 === Tr.data[1] && 0 === Tr.data[2])
                        continue;
                    _r.copy(l.getPosition()),
                        Gt.multiplyVector3(_r),
                        P(u, 3 * Q, Tr),
                        L(c, 4 * Q, _r, s),
                        b(d, 3 * Q, o, n),
                        f[Q] = i.castShadow ? pt : ft,
                        i.castShadow && vt.push(i),
                        Q += 1
                } else if (i instanceof XG.PointLight) {
                    if (nt += 1,
                        !i.visible)
                        continue;
                    _r.copy(l.getPosition()),
                        Gt.multiplyVector3(_r),
                        P(m, 3 * J, _r),
                        b(p, 3 * J, o, n),
                        v[J] = s,
                        J += 1
                } else if (i instanceof XG.SphereLight) {
                    if (st += 1,
                        !i.visible)
                        continue;
                    _r.copy(l.getPosition()),
                        Gt.multiplyVector3(_r),
                        P(S, 3 * $, _r),
                        b(g, 3 * $, o, n),
                        F(x, 3 * $, s, i.radius, i.castShadow ? pt : ft),
                        i.castShadow && xt.push(i),
                        $ += 1
                } else if (i instanceof XG.TubeLight) {
                    if (lt += 1,
                        !i.visible)
                        continue;
                    _r.copy(i.endPoint0.matrixWorld.getPosition()),
                        Gt.multiplyVector3(_r),
                        P(M, 3 * et, _r),
                        _r.copy(i.endPoint1.matrixWorld.getPosition()),
                        Gt.multiplyVector3(_r),
                        P(y, 3 * et, _r),
                        b(G, 3 * et, o, n),
                        E(w, 2 * et, s, i.radius),
                        et += 1
                } else if (i instanceof XG.SpotLight) {
                    if (ht += 1,
                        !i.visible)
                        continue;
                    _r.copy(l.getPosition()),
                        Gt.multiplyVector3(_r),
                        Tr.copy(l.getPosition()),
                        Tr.subSelf(i.target.matrixWorld.getPosition()),
                        Tr.normalize(),
                        Gt.rotateAxis(Tr),
                        P(X, 3 * tt, _r),
                        P(C, 3 * tt, Tr),
                        b(D, 3 * tt, o, n),
                        mt = Math.cos(.5 * i.angle),
                        R(A, 4 * tt, mt, i.exponent, s, i.castShadow ? pt : ft),
                        i.castShadow && gt.push(i),
                        tt += 1
                } else if (i instanceof XG.HemisphereLight) {
                    if (dt += 1,
                        !i.visible)
                        continue;
                    if (Tr.copy(l.getPosition()),
                        Tr.normalize(),
                        Gt.rotateAxis(Tr),
                        0 === Tr.data[0] && 0 === Tr.data[1] && 0 === Tr.data[2])
                        continue;
                    P(U, 3 * rt, Tr),
                        b(_, 3 * rt, i.color, n),
                        b(T, 3 * rt, i.groundColor, n),
                        rt += 1
                } else if (i instanceof XG.AreaLight) {
                    if (ut += 1,
                        !i.visible)
                        continue;
                    _r.copy(l.getPosition()),
                        Gt.multiplyVector3(_r),
                        br.copy(i.normal),
                        l.rotateAxis(br),
                        Gt.rotateAxis(br),
                        Pr.copy(i.right),
                        l.rotateAxis(Pr),
                        Gt.rotateAxis(Pr),
                        Lr.cross(Pr, br),
                        Lr.normalize(),
                        P(I, 3 * at, _r),
                        P(B, 3 * at, br),
                        P(O, 3 * at, Pr),
                        P(k, 3 * at, Lr),
                        b(N, 3 * at, o, n),
                        F(H, 3 * at, i.constantAttenuation, i.linearAttenuation, i.quadraticAttenuation),
                        R(V, 4 * at, i.width, i.height, i.texture ? 1 : 0, i.castShadow ? pt : ft),
                        z[at] = i.texture,
                        i.castShadow && St.push(i),
                        at += 1
                } else if (i instanceof XG.ImageLight) {
                    if (ct += 1,
                        !i.visible)
                        continue;
                    i.textureDiffuse instanceof XG.RenderTargetCube && (n /= Wt.brightness),
                        Wt.gammaInput && (n *= n),
                        _r.copy(l.getPosition()),
                        P(Z, 3 * it, _r),
                        P(Y, 3 * it, i.size),
                        F(W, 3 * it, i.textureSpecular.mipmapCount, n, i.local ? 1 : 0),
                        j[it] = i.textureDiffuse,
                        q[it] = i.textureSpecular,
                        K[it] = i.textureMip,
                        it += 1
                } else if (i instanceof XG.DayLight) {
                    if (dt += 1,
                        ot += 1,
                        !i.visible)
                        continue;
                    if (Tr.copy(i.hemiPosition),
                        Tr.normalize(),
                        Gt.rotateAxis(Tr),
                        0 === Tr.data[0] && 0 === Tr.data[1] && 0 === Tr.data[2])
                        continue;
                    if (P(U, 3 * rt, Tr),
                        b(_, 3 * rt, i.skyColor, i.hemiIntensity),
                        b(T, 3 * rt, i.groundColor, i.hemiIntensity),
                        rt += 1,
                        Tr.copy(l.getPosition()),
                        Tr.subSelf(i.target.matrixWorld.getPosition()),
                        Tr.normalize(),
                        Gt.rotateAxis(Tr),
                        0 === Tr.data[0] && 0 === Tr.data[1] && 0 === Tr.data[2])
                        continue;
                    _r.copy(l.getPosition()),
                        Gt.multiplyVector3(_r),
                        P(u, 3 * Q, Tr),
                        L(c, 4 * Q, _r, s),
                        b(d, 3 * Q, o, i.sunIntensity),
                        f[Q] = i.castShadow ? pt : ft,
                        i.castShadow && vt.push(i),
                        Q += 1
                } else if (i instanceof XG.DayLightCube) {
                    if (ct += 1,
                        ot += 1,
                        !i.visible)
                        continue;
                    var Mt = i.ambientIntensity;
                    if (Wt.gammaInput && (Mt *= Mt),
                        _r.copy(l.getPosition()),
                        P(Z, 3 * it, _r),
                        F(Y, 3 * it, 0, 0, 0),
                        F(W, 3 * it, i.textureSpecular.mipmapCount, Mt, i.local ? 1 : 0),
                        j[it] = i.textureDiffuse,
                        q[it] = i.textureSpecular,
                        K[it] = i.textureMip,
                        it += 1,
                        Tr.copy(l.getPosition()),
                        Tr.subSelf(i.target.matrixWorld.getPosition()),
                        Tr.normalize(),
                        Gt.rotateAxis(Tr),
                        0 === Tr.data[0] && 0 === Tr.data[1] && 0 === Tr.data[2])
                        continue;
                    _r.copy(l.getPosition()),
                        Gt.multiplyVector3(_r),
                        P(u, 3 * Q, Tr),
                        L(c, 4 * Q, _r, s),
                        b(d, 3 * Q, o, n),
                        f[Q] = i.castShadow ? pt : ft,
                        i.castShadow && vt.push(i),
                        Q += 1
                }
                i.castShadow && (pt += 1)
            }
        var yt = h.shadowCasters;
        yt.length = 0;
        var wt, Dt, Xt;
        for (wt = 0,
            Dt = vt.length; Dt > wt; wt++)
            Xt = vt[wt],
                yt.push(Xt);
        for (wt = 0,
            Dt = gt.length; Dt > wt; wt++)
            Xt = gt[wt],
                yt.push(Xt);
        for (wt = 0,
            Dt = St.length; Dt > wt; wt++)
            Xt = St[wt],
                yt.push(Xt);
        for (wt = 0,
            Dt = xt.length; Dt > wt; wt++)
            Xt = xt[wt],
                yt.push(Xt);
        for (r = 3 * Q,
            a = Math.max(d.length, 3 * ot); a > r; r++)
            d[r] = 0;
        for (r = 3 * J,
            a = Math.max(p.length, 3 * nt); a > r; r++)
            p[r] = 0;
        for (r = 3 * $,
            a = Math.max(g.length, 3 * st); a > r; r++)
            g[r] = 0;
        for (r = 3 * et,
            a = Math.max(G.length, 3 * lt); a > r; r++)
            G[r] = 0;
        for (r = 3 * tt,
            a = Math.max(D.length, 3 * ht); a > r; r++)
            D[r] = 0;
        for (r = 3 * rt,
            a = Math.max(_.length, 3 * dt); a > r; r++)
            _[r] = 0;
        for (r = 3 * rt,
            a = Math.max(T.length, 3 * dt); a > r; r++)
            T[r] = 0;
        for (r = 3 * at,
            a = Math.max(N.length, 3 * ut); a > r; r++)
            N[r] = 0;
        h.directional.length = Q,
            h.point.length = J,
            h.sphere.length = $,
            h.tube.length = et,
            h.spot.length = tt,
            h.hemi.length = rt,
            h.area.length = at,
            h.image.length = it
    }
    function N(e, t) {
        var r;
        "fragment" === e ? r = _t.FRAGMENT_SHADER : "vertex" === e && (r = _t.VERTEX_SHADER);
        var a = _t.createShader(r);
        _t.shaderSource(a, t),
            _t.compileShader(a),
            _t.getShaderParameter(a, _t.COMPILE_STATUS) || console.error(e.toUpperCase() + " SHADER COMPILATION FAILED");
        var i = _t.getShaderInfoLog(a);
        if ("" !== i) {
            var o = XG.DebugUtils.parseGLSLShaderErrorLog(i);
            XG.DebugUtils.prettyPrintShaderErrors(t, o)
        }
        return a
    }
    function I(e) {
        var t, r, a = [];
        for (var i in e)
            t = e[i],
                t !== !1 && (void 0 !== t ? (r = "#define " + i + " " + t,
                    a.push(r)) : console.warn("XG.ForwardRenderer generateDefines(): undefined value for label [" + i + "]"));
        return a.join("\n")
    }
    function B(e) {
        var t, r, a, i = {
            OES_standard_derivatives: "GL_OES_standard_derivatives",
            WEBGL_draw_buffers: "GL_EXT_draw_buffers",
            EXT_shader_texture_lod: "GL_EXT_shader_texture_lod",
            EXT_frag_depth: "GL_EXT_frag_depth"
        }, o = [];
        for (var n in e)
            r = e[n],
                r !== !1 && (void 0 !== r ? (t = i[n],
                    void 0 !== t ? (a = "#extension " + t + " : enable",
                        o.push(a)) : console.warn("XG.ForwardRenderer generateExtensions(): unknown extension [" + n + "]")) : console.warn("XG.ForwardRenderer generateExtensions(): undefined state for extension [" + n + "]"));
        return o.join("\n")
    }
    function O(e, t, r, a, i) {
        var o = t.fragmentShader
            , n = t.vertexShader
            , s = t.extensions || {}
            , l = t.defines || {}
            , h = [];
        e ? h.push(e) : (h.push(o),
            h.push(n));
        var d;
        for (d in l)
            h.push(d),
                h.push(l[d]);
        for (d in i)
            h.push(d),
                h.push(i[d]);
        for (var u = h.join(), c = 0, f = jt.length; f > c; c++) {
            var p = jt[c];
            if (p.code === u)
                return p.usedTimes++,
                    p.program
        }
        var m = "SHADOWMAP_TYPE_BASIC";
        i.shadowMapType === XG.PCFShadowMap ? m = "SHADOWMAP_TYPE_PCF" : i.shadowMapType === XG.PCFSoftShadowMap ? m = "SHADOWMAP_TYPE_PCF_SOFT" : i.shadowMapType === XG.PCFSoftHQShadowMap && (m = "SHADOWMAP_TYPE_PCF_SOFT_HQ");
        var v;
        switch (At) {
            case XG.SimpleOperator:
                v = "TONEMAP_SIMPLE";
                break;
            case XG.LinearOperator:
                v = "TONEMAP_LINEAR";
                break;
            case XG.ReinhardOperator:
                v = "TONEMAP_REINHARD";
                break;
            case XG.FilmicOperator:
                v = "TONEMAP_FILMIC";
                break;
            case XG.Filmic2015Operator:
                v = "TONEMAP_FILMIC_2015";
                break;
            case XG.UnchartedOperator:
                v = "TONEMAP_UNCHARTED";
                break;
            case XG.LumaReinhardOperator:
                v = "TONEMAP_REINHARD_LUMA";
                break;
            case XG.WhitePreservingReinhardOperator:
                v = "TONEMAP_REINHARD_WHITE";
                break;
            case XG.PhotographicOperator:
                v = "TONEMAP_PHOTOGRAPHIC"
        }
        var g;
        switch (Wt.specularBRDF) {
            case XG.SimpleBRDF:
                g = "BRDF_SIMPLE";
                break;
            case XG.BlinnPhongBRDF:
                g = "BRDF_BLINN_PHONG";
                break;
            case XG.GGXBRDF:
                g = "BRDF_GGX"
        }
        var S;
        i.fog instanceof XG.LinearFog ? S = "LINEAR_FOG" : i.fog instanceof XG.ExponentialFog ? S = "EXPONENTIAL_FOG" : i.fog instanceof XG.AtmosphericFog && (S = "ATMOSPHERIC_FOG");
        var x = i.bumpMap || i.normalMap || i.bumpDetailMap || i.normalDetailMap || i.normalGlossMap || i.wrapAroundSkin
            , G = i.maxImageLights > 0;
        s.OES_standard_derivatives = Yr && (s.OES_standard_derivatives || !!x),
            s.EXT_shader_texture_lod = Qr && (s.EXT_shader_texture_lod || !!G);
        var M = B(s)
            , y = I(l)
            , w = _t.createProgram()
            , D = ["precision " + vt + " float;", "precision " + vt + " int;", y, Wt.gammaInput ? "#define GAMMA_INPUT" : "", Wt.gammaOutput ? "#define GAMMA_OUTPUT" : "", Wt.physicallyBasedShading ? "#define PHYSICALLY_BASED_SHADING" : "", At ? "#define TONEMAPPING" : "", v ? "#define " + v : "", Gt ? "#define DITHERING_ENABLED" : "", "#define " + g, "#define MAX_DIR_LIGHTS " + i.maxDirLights, "#define MAX_POINT_LIGHTS " + i.maxPointLights, "#define MAX_SPHERE_LIGHTS " + i.maxSphereLights, "#define MAX_TUBE_LIGHTS " + i.maxTubeLights, "#define MAX_SPOT_LIGHTS " + i.maxSpotLights, "#define MAX_HEMI_LIGHTS " + i.maxHemiLights, "#define MAX_AREA_LIGHTS " + i.maxAreaLights, "#define MAX_IMAGE_LIGHTS " + i.maxImageLights, i.areaTextures ? "#define AREA_TEXTURE" : "", jr && Wt.shadowMapUseDepthTextures ? "#define DEPTH_TEXTURES" : "", "#define MAX_SHADOWS " + i.maxShadows, i.alphaTest ? "#define ALPHATEST " + i.alphaTest : "", i.map ? "#define USE_MAP" : "", i.lightMap ? "#define USE_LIGHTMAP" : "", Yr && i.bumpMap ? "#define USE_BUMPMAP" : "", Yr && i.normalMap ? "#define USE_NORMALMAP" : "", Yr && i.normalGlossMap ? "#define USE_NORMALGLOSSMAP" : "", Yr && i.bumpDetailMap ? "#define USE_BUMPDETAILMAP" : "", Yr && i.normalDetailMap ? "#define USE_NORMALDETAILMAP" : "", i.glossMap ? "#define USE_GLOSSMAP" : "", i.specularMap ? "#define USE_SPECULARMAP" : "", i.vertexColors ? "#define USE_COLOR" : "", i.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", i.shadowMapEnabled ? "#define " + m : "", i.shadowMapDebug ? "#define SHADOWMAP_DEBUG" : "", i.shadowMapCascade ? "#define SHADOWMAP_CASCADE" : "", "#define DIR_INDEX_OFFSET " + i.dirIndexOffset, "#define SPOT_INDEX_OFFSET " + i.spotIndexOffset, "#define AREA_INDEX_OFFSET " + i.areaIndexOffset, "#define SPHERE_INDEX_OFFSET " + i.sphereIndexOffset, i.isParticle ? "#define PARTICLE" : "", i.sizeAttenuation ? "#define USE_PARTICLE_SIZEATTENUATION" : "", i.interpolateParticleFrames ? "#define INTERPOLATE_PARTICLE_FRAMES" : "", i.wrapAround ? "#define WRAP_AROUND" : "", Yr && i.wrapAroundSkin ? "#define WRAP_AROUND_SKIN" : "", i.doubleSided ? "#define DOUBLE_SIDED" : "", i.flipSided ? "#define FLIP_SIDED" : "", i.osxHack ? "#define OSX_HACK" : "", "uniform mat4 viewMatrix;", "uniform vec3 cameraPosition;", ""].join("\n")
            , X = [Or ? "#define VERTEX_TEXTURES" : "", "#define MAX_BONES " + i.maxBones, i.skinning ? "#define USE_SKINNING" : "", i.useVertexTexture ? "#define BONE_TEXTURE" : "", i.boneTextureWidth ? "#define N_BONE_PIXEL_X " + i.boneTextureWidth.toFixed(1) : "", i.boneTextureHeight ? "#define N_BONE_PIXEL_Y " + i.boneTextureHeight.toFixed(1) : "", i.morphTargets ? "#define USE_MORPHTARGETS" : "", i.morphNormals ? "#define USE_MORPHNORMALS" : "", "#define MAX_MORPHTARGETS " + i.maxMorphTargets, "#define MAX_MORPHNORMALS " + i.maxMorphNormals, i.useFog && i.fog ? "#define USE_FOG" : "", i.useFog && i.fog ? "#define " + S : "", "uniform mat4 modelMatrix;", "uniform mat4 modelViewMatrix;", "uniform mat4 projectionMatrix;", "uniform mat3 normalMatrix;", "attribute vec3 position;", "attribute vec3 normal;", "attribute vec2 uv;", "attribute vec2 uv2;", "#ifdef USE_COLOR", "attribute vec3 color;", "#endif", "#ifdef USE_MORPHTARGETS", "attribute vec3 morphTarget0;", "attribute vec3 morphTarget1;", "attribute vec3 morphTarget2;", "attribute vec3 morphTarget3;", "#ifdef USE_MORPHNORMALS", "attribute vec3 morphNormal0;", "attribute vec3 morphNormal1;", "attribute vec3 morphNormal2;", "attribute vec3 morphNormal3;", "#endif", "#endif", "#ifdef USE_SKINNING", "attribute vec4 skinIndex;", "attribute vec4 skinWeight;", "#endif", ""].join("\n")
            , C = [Qr ? "#define SUPPORTS_TEXTURE_LOD" : "", i.useFog && i.fog ? "#define USE_FOG" : "", i.useFog && i.fog ? "#define " + S : "", i.metal ? "#define METAL" : "", i.parallax ? "#define USE_PARALLAX" : "", i.parallax && i.parallaxRefineSteps > 0 ? "#define PARALLAX_REFINE_STEPS " + i.parallaxRefineSteps.toFixed(0) : "", ""].join("\n")
            , A = N("fragment", M + "\n" + D + C + o)
            , _ = N("vertex", D + X + n);
        _t.attachShader(w, _),
            _t.attachShader(w, A),
            _t.linkProgram(w),
            _t.getProgramParameter(w, _t.LINK_STATUS) || console.error("Could not link shader program\nVALIDATE_STATUS: " + _t.getProgramParameter(w, _t.VALIDATE_STATUS) + "\nGL_ERROR: " + XG.DebugUtils.translateGLErrorCode(_t.getError()));
        var T = _t.getProgramInfoLog(w);
        if ("" !== T)
            if (zt) {
                var b = (zt.getTranslatedShaderSource(_),
                    zt.getTranslatedShaderSource(A))
                    , P = XG.DebugUtils.parseTranslatedShaderErrorLog(T);
                XG.DebugUtils.prettyPrintTranslatedShaderErrors(b, P)
            } else
                console.warn("PROGRAM_INFO_LOG: " + T);
        _t.deleteShader(A),
            _t.deleteShader(_),
            w.uniforms = {},
            w.attributes = {};
        var L;
        L = [];
        for (d in r)
            L.push(d);
        k(w, L),
            L = [];
        for (d in a)
            L.push(d);
        return V(w, L),
            w.id = qt++,
            jt.push({
                program: w,
                code: u,
                usedTimes: 1
            }),
            Wt.info.memory.programs = jt.length,
            w
    }
    function k(e, t) {
        var r, a, i;
        for (r = 0,
            a = t.length; a > r; r++)
            i = t[r],
                e.uniforms[i] = _t.getUniformLocation(e, i)
    }
    function V(e, t) {
        var r, a, i;
        for (r = 0,
            a = t.length; a > r; r++)
            i = t[r],
                e.attributes[i] = _t.getAttribLocation(e, i)
    }
    function H(e) {
        return 0 === (e & e - 1)
    }
    function z(e, t, r) {
        r ? (_t.texParameteri(e, _t.TEXTURE_WRAP_S, t.wrapS),
            _t.texParameteri(e, _t.TEXTURE_WRAP_T, t.wrapT),
            _t.texParameteri(e, _t.TEXTURE_MAG_FILTER, t.magFilter),
            _t.texParameteri(e, _t.TEXTURE_MIN_FILTER, t.minFilter)) : (_t.texParameteri(e, _t.TEXTURE_WRAP_S, _t.CLAMP_TO_EDGE),
                _t.texParameteri(e, _t.TEXTURE_WRAP_T, _t.CLAMP_TO_EDGE),
                _t.texParameteri(e, _t.TEXTURE_MAG_FILTER, nt(t.magFilter)),
                _t.texParameteri(e, _t.TEXTURE_MIN_FILTER, nt(t.minFilter))),
            Ft && t.type !== XG.FloatType && (t.anisotropy > 1 || t.__oldAnisotropy) && (_t.texParameterf(e, Ft.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(t.anisotropy, Br)),
                t.__oldAnisotropy = t.anisotropy)
    }
    function W(e, t) {
        _t.activeTexture(_t.TEXTURE0 + t),
            _t.bindTexture(_t.TEXTURE_2D, e.__webglTexture),
            Dr[t] = e.id,
            _t.pixelStorei(_t.UNPACK_FLIP_Y_WEBGL, e.flipY),
            _t.pixelStorei(_t.UNPACK_PREMULTIPLY_ALPHA_WEBGL, e.premultiplyAlpha),
            _t.pixelStorei(_t.UNPACK_ALIGNMENT, e.unpackAlignment);
        var r = e.image
            , a = H(r.width) && H(r.height)
            , i = e.format
            , o = e.type;
        z(_t.TEXTURE_2D, e, a);
        var n, s = e.mipmaps;
        if (e instanceof XG.DataTexture)
            if (s.length > 0 && a) {
                for (var l = 0, h = s.length; h > l; l++)
                    n = s[l],
                        _t.texImage2D(_t.TEXTURE_2D, l, i, n.width, n.height, 0, i, o, n.data);
                e.generateMipmaps = !1
            } else
                _t.texImage2D(_t.TEXTURE_2D, 0, i, r.width, r.height, 0, i, o, r.data);
        else if (e instanceof XG.CompressedTexture)
            for (var l = 0, h = s.length; h > l; l++)
                n = s[l],
                    _t.pixelStorei(_t.UNPACK_ALIGNMENT, n.unpackAlignment),
                    i === XG.RGBAFormat || i === XG.RGBFormat ? _t.texImage2D(_t.TEXTURE_2D, l, i, n.width, n.height, 0, i, o, n.data) : _t.compressedTexImage2D(_t.TEXTURE_2D, l, i, n.width, n.height, 0, n.data);
        else if (s.length > 0 && a) {
            for (var l = 0, h = s.length; h > l; l++)
                n = s[l],
                    _t.texImage2D(_t.TEXTURE_2D, l, i, i, o, n);
            e.generateMipmaps = !1
        } else
            _t.texImage2D(_t.TEXTURE_2D, 0, i, i, o, e.image);
        e.generateMipmaps && a && _t.generateMipmap(_t.TEXTURE_2D),
            e.needsUpdate = !1,
            e.onUpdate && e.onUpdate()
    }
    function j(e, t) {
        if (e.width <= t && e.height <= t)
            return e;
        var r = Math.max(e.width, e.height)
            , a = Math.floor(e.width * t / r)
            , i = Math.floor(e.height * t / r)
            , o = document.createElement("canvas");
        o.width = a,
            o.height = i;
        var n = o.getContext("2d");
        return n.drawImage(e, 0, 0, e.width, e.height, 0, 0, a, i),
            o
    }
    function q(e, t) {
        _t.activeTexture(_t.TEXTURE0 + t),
            _t.bindTexture(_t.TEXTURE_CUBE_MAP, e.image.__webglTextureCube),
            Dr[t] = e.id,
            _t.pixelStorei(_t.UNPACK_FLIP_Y_WEBGL, e.flipY),
            _t.pixelStorei(_t.UNPACK_PREMULTIPLY_ALPHA_WEBGL, e.premultiplyAlpha),
            _t.pixelStorei(_t.UNPACK_ALIGNMENT, e.unpackAlignment);
        for (var r = e instanceof XG.CompressedTexture, a = [], i = 0; 6 > i; i++)
            a[i] = Wt.autoScaleCubemaps && !r ? j(e.image[i], Ir) : e.image[i];
        var o = a[0]
            , n = H(o.width) && H(o.height)
            , s = e.format
            , l = e.type;
        z(_t.TEXTURE_CUBE_MAP, e, n);
        for (var i = 0; 6 > i; i++) {
            var h = a[i].mipmaps;
            if (h && h.length > 0)
                for (var d = 0, u = h.length; u > d; d++) {
                    var c = h[d];
                    _t.pixelStorei(_t.UNPACK_ALIGNMENT, c.unpackAlignment),
                        s === XG.RGBAFormat || s === XG.RGBFormat ? _t.texImage2D(_t.TEXTURE_CUBE_MAP_POSITIVE_X + i, d, s, c.width, c.height, 0, s, l, c.data) : _t.compressedTexImage2D(_t.TEXTURE_CUBE_MAP_POSITIVE_X + i, d, s, c.width, c.height, 0, c.data)
                }
            else
                _t.texImage2D(_t.TEXTURE_CUBE_MAP_POSITIVE_X + i, 0, s, s, l, a[i])
        }
        e.generateMipmaps && n && (_t.generateMipmap(_t.TEXTURE_CUBE_MAP),
            e.mipmapCount = Math.log(Math.max(o.width, o.height)) / Math.LN2),
            e.needsUpdate = !1,
            e.onUpdate && e.onUpdate()
    }
    function K(e, t) {
        if (!e.__webglInit) {
            e.__webglInit = !0,
                e.image.__webglTextureCube = _t.createTexture(),
                Wt.info.memory.textures++,
                _t.activeTexture(_t.TEXTURE0 + t),
                _t.bindTexture(_t.TEXTURE_CUBE_MAP, e.image.__webglTextureCube),
                Dr[t] = e.id;
            for (var r = 0; 6 > r; r++)
                _t.texImage2D(_t.TEXTURE_CUBE_MAP_POSITIVE_X + r, 0, _t.RGBA, 1, 1, 0, _t.RGBA, _t.UNSIGNED_BYTE, Rr)
        }
        e.needsUpdate && q(e, t),
            Dr[t] !== e.id && e.image.__webglTextureCube && (_t.activeTexture(_t.TEXTURE0 + t),
                _t.bindTexture(_t.TEXTURE_CUBE_MAP, e.image.__webglTextureCube),
                Dr[t] = e.id)
    }
    function Z(e, t) {
        e.__webglInit || (it(e),
            e.__webglInit = !0),
            Dr[t] !== e.id && e.__webglTexture && (_t.activeTexture(_t.TEXTURE0 + t),
                _t.bindTexture(_t.TEXTURE_CUBE_MAP, e.__webglTexture),
                Dr[t] = e.id)
    }
    function Y(e, t, r, a, i) {
        _t.bindFramebuffer(_t.FRAMEBUFFER, e),
            i && _t.framebufferTexture2D(_t.FRAMEBUFFER, _t.COLOR_ATTACHMENT0, r, t.__webglTexture, 0),
            a && _t.framebufferTexture2D(_t.FRAMEBUFFER, _t.DEPTH_ATTACHMENT, r, t.depthTexture.__webglTexture, 0)
    }
    function Q(e, t) {
        _t.bindRenderbuffer(_t.RENDERBUFFER, e),
            t.depthBuffer && !t.stencilBuffer ? (_t.renderbufferStorage(_t.RENDERBUFFER, _t.DEPTH_COMPONENT16, t.width, t.height),
                _t.framebufferRenderbuffer(_t.FRAMEBUFFER, _t.DEPTH_ATTACHMENT, _t.RENDERBUFFER, e)) : !t.depthBuffer && t.stencilBuffer ? (_t.renderbufferStorage(_t.RENDERBUFFER, _t.STENCIL_INDEX8, t.width, t.height),
                    _t.framebufferRenderbuffer(_t.FRAMEBUFFER, _t.STENCIL_ATTACHMENT, _t.RENDERBUFFER, e)) : t.depthBuffer && t.stencilBuffer && (_t.renderbufferStorage(_t.RENDERBUFFER, _t.DEPTH_STENCIL, t.width, t.height),
                        _t.framebufferRenderbuffer(_t.FRAMEBUFFER, _t.DEPTH_STENCIL_ATTACHMENT, _t.RENDERBUFFER, e))
    }
    function J(e) {
        if (!qr)
            return void console.error("XG.ForwardRenderer: can't create RenderTargetArray");
        var t = e.colorTexture.length;
        e.__webglFramebuffer = _t.createFramebuffer(),
            e.__attachments = [],
            _t.bindFramebuffer(_t.FRAMEBUFFER, e.__webglFramebuffer);
        for (var r = 0; t > r; r++)
            e.__attachments.push(_t.COLOR_ATTACHMENT0 + r);
        Ht.drawBuffersEXT ? Ht.drawBuffersEXT(e.__attachments) : Ht.drawBuffersWEBGL(e.__attachments),
            e.__webglTexture = [];
        for (var r = 0; t > r; r++) {
            var a = e.colorTexture[r];
            a.__webglTexture = _t.createTexture(),
                Wt.info.memory.textures++
        }
        e.depthTexture ? (e.depthTexture.__webglTexture = _t.createTexture(),
            Wt.info.memory.textures++) : e.__webglRenderbuffer = _t.createRenderbuffer()
    }
    function $(e) {
        var t = H(e.width) && H(e.height)
            , r = e.colorTexture.length;
        _t.bindFramebuffer(_t.FRAMEBUFFER, e.__webglFramebuffer);
        for (var a = 0; r > a; a++) {
            var i = e.__attachments[a]
                , o = e.colorTexture[a]
                , n = o.format
                , s = o.type;
            _t.bindTexture(_t.TEXTURE_2D, o.__webglTexture),
                z(_t.TEXTURE_2D, o, t),
                _t.texImage2D(_t.TEXTURE_2D, 0, n, e.width, e.height, 0, n, s, null),
                _t.framebufferTexture2D(_t.FRAMEBUFFER, i, _t.TEXTURE_2D, o.__webglTexture, 0),
                o.needsUpdate = !1
        }
        e.depthTexture ? (_t.bindTexture(_t.TEXTURE_2D, e.depthTexture.__webglTexture),
            z(_t.TEXTURE_2D, e.depthTexture, t),
            _t.texImage2D(_t.TEXTURE_2D, 0, _t.DEPTH_COMPONENT, e.width, e.height, 0, _t.DEPTH_COMPONENT, e.depthTexture.depthTextureType, null),
            _t.framebufferTexture2D(_t.FRAMEBUFFER, _t.DEPTH_ATTACHMENT, _t.TEXTURE_2D, e.depthTexture.__webglTexture, 0),
            e.depthTexture.needsUpdate = !1) : Q(e.__webglRenderbuffer, e)
    }
    function et(e) {
        e.__webglFramebuffer = [],
            e.__webglRenderbuffer = [],
            e.__webglTexture = _t.createTexture();
        for (var t = 0; 6 > t; t++)
            e.__webglFramebuffer[t] = _t.createFramebuffer(),
                e.__webglRenderbuffer[t] = _t.createRenderbuffer();
        Wt.info.memory.textures++
    }
    function tt(e) {
        var t = H(e.width) && H(e.height)
            , r = e.format
            , a = e.type;
        _t.activeTexture(_t.TEXTURE0),
            _t.bindTexture(_t.TEXTURE_CUBE_MAP, e.__webglTexture),
            z(_t.TEXTURE_CUBE_MAP, e, t);
        for (var i = 0; 6 > i; i++)
            _t.texImage2D(_t.TEXTURE_CUBE_MAP_POSITIVE_X + i, 0, r, e.width, e.height, 0, r, a, null),
                Y(e.__webglFramebuffer[i], e, _t.TEXTURE_CUBE_MAP_POSITIVE_X + i, !1, !0),
                Q(e.__webglRenderbuffer[i], e);
        t && (e.generateMipmaps || e.minFilter !== XG.NearestFilter && e.minFilter !== XG.LinearFilter) && _t.generateMipmap(_t.TEXTURE_CUBE_MAP),
            t && (e.mipmapCount = Math.log(Math.max(e.width, e.height)) / Math.LN2)
    }
    function rt(e) {
        var t = e.useColorTexture
            , r = e.useDepthTexture && jr;
        e.__webglFramebuffer = _t.createFramebuffer(),
            t && (e.__webglTexture = _t.createTexture(),
                Wt.info.memory.textures++),
            e.shareDepthFrom || (r ? (e.depthTexture = {
                __webglTexture: _t.createTexture(),
                id: XG.TextureIdCount++
            },
                Wt.info.memory.textures++) : e.__webglRenderbuffer = _t.createRenderbuffer())
    }
    function at(e) {
        var t = e.useColorTexture
            , r = e.useDepthTexture && jr
            , a = H(e.width) && H(e.height)
            , i = e.format
            , o = e.type;
        t && (_t.activeTexture(_t.TEXTURE0),
            _t.bindTexture(_t.TEXTURE_2D, e.__webglTexture),
            z(_t.TEXTURE_2D, e, a),
            _t.texImage2D(_t.TEXTURE_2D, 0, i, e.width, e.height, 0, i, o, null),
            a && e.generateMipmaps && _t.generateMipmap(_t.TEXTURE_2D)),
            r && (e.shareDepthFrom ? e.depthTexture = e.shareDepthFrom.depthTexture : (_t.bindTexture(_t.TEXTURE_2D, e.depthTexture.__webglTexture),
                z(_t.TEXTURE_2D, e, a),
                _t.texImage2D(_t.TEXTURE_2D, 0, _t.DEPTH_COMPONENT, e.width, e.height, 0, _t.DEPTH_COMPONENT, e.depthTextureType, null))),
            Y(e.__webglFramebuffer, e, _t.TEXTURE_2D, r, t),
            r || (e.shareDepthFrom && e.shareDepthFrom.depthTexture ? (e.depthTexture = e.shareDepthFrom.depthTexture,
                _t.framebufferTexture2D(_t.FRAMEBUFFER, _t.DEPTH_ATTACHMENT, _t.TEXTURE_2D, e.depthTexture.__webglTexture, 0)) : e.shareDepthFrom ? (e.__webglRenderbuffer = e.shareDepthFrom.__webglRenderbuffer,
                    e.depthBuffer && !e.stencilBuffer ? _t.framebufferRenderbuffer(_t.FRAMEBUFFER, _t.DEPTH_ATTACHMENT, _t.RENDERBUFFER, e.__webglRenderbuffer) : e.depthBuffer && e.stencilBuffer && _t.framebufferRenderbuffer(_t.FRAMEBUFFER, _t.DEPTH_STENCIL_ATTACHMENT, _t.RENDERBUFFER, e.__webglRenderbuffer)) : Q(e.__webglRenderbuffer, e))
    }
    function it(e) {
        if (e.needsUpdate) {
            var t = e instanceof XG.RenderTargetCube
                , r = e instanceof XG.RenderTargetArray;
            void 0 === e.__webglFramebuffer && (void 0 === e.depthBuffer && (e.depthBuffer = !0),
                void 0 === e.stencilBuffer && (e.stencilBuffer = !0),
                r ? J(e) : t ? et(e) : rt(e)),
                r ? $(e) : t ? tt(e) : at(e),
                t ? _t.bindTexture(_t.TEXTURE_CUBE_MAP, null) : _t.bindTexture(_t.TEXTURE_2D, null),
                Dr[0] = -1,
                _t.bindRenderbuffer(_t.RENDERBUFFER, null),
                _t.bindFramebuffer(_t.FRAMEBUFFER, null),
                e.needsUpdate = !1,
                e.onUpdate && e.onUpdate()
        }
    }
    function ot(e) {
        if (_t.activeTexture(_t.TEXTURE0),
            e instanceof XG.RenderTargetCube)
            _t.bindTexture(_t.TEXTURE_CUBE_MAP, e.__webglTexture),
                _t.generateMipmap(_t.TEXTURE_CUBE_MAP),
                _t.bindTexture(_t.TEXTURE_CUBE_MAP, null);
        else if (e instanceof XG.RenderTargetArray) {
            for (var t = 0, r = e.colorTexture.length; r > t; t++)
                _t.bindTexture(_t.TEXTURE_2D, e.colorTexture[t].__webglTexture),
                    _t.generateMipmap(_t.TEXTURE_2D);
            _t.bindTexture(_t.TEXTURE_2D, null)
        } else
            _t.bindTexture(_t.TEXTURE_2D, e.__webglTexture),
                _t.generateMipmap(_t.TEXTURE_2D),
                _t.bindTexture(_t.TEXTURE_2D, null);
        Dr[0] = -1
    }
    function nt(e) {
        return e === XG.NearestFilter || e === XG.NearestMipMapNearestFilter || e === XG.NearestMipMapLinearFilter ? _t.NEAREST : _t.LINEAR
    }
    function st(e) {
        if (kr && e && e.useVertexTexture)
            return 1024;
        var t = _t.getParameter(_t.MAX_VERTEX_UNIFORM_VECTORS)
            , r = Math.floor((t - 20) / 4)
            , a = r;
        return void 0 !== e && e instanceof XG.SkinnedMesh && (a = Math.min(e.bones.length, a),
            a < e.bones.length && console.warn("XG.ForwardRenderer: too many bones - " + e.bones.length + ", this GPU supports just " + a + " (try OpenGL instead of ANGLE)")),
            a
    }
    function lt(e) {
        var t, r, a, i, o, n, s, l, h, d, u, c, f, p;
        r = a = i = o = n = s = l = h = d = 0,
            u = c = f = p = 0;
        for (var m = 0, v = e.length; v > m; m++)
            t = e[m],
                t.onlyShadow || (t instanceof XG.DirectionalLight && (r++,
                    t.castShadow && u++),
                    t instanceof XG.SpotLight && (n++,
                        t.castShadow && c++),
                    t instanceof XG.AreaLight && (l++,
                        t.texture && h++,
                        t.castShadow && f++),
                    t instanceof XG.DayLight && (r++,
                        s++,
                        t.castShadow && u++),
                    t instanceof XG.DayLightCube && (r++,
                        d++,
                        t.castShadow && u++),
                    t instanceof XG.SphereLight && (i++,
                        t.castShadow && p++),
                    t instanceof XG.PointLight && a++,
                    t instanceof XG.TubeLight && o++,
                    t instanceof XG.HemisphereLight && s++,
                    t instanceof XG.ImageLight && d++);
        var g = 0
            , S = g + u
            , x = S + c
            , G = x + f
            , M = {
                directional: r,
                point: a,
                sphere: i,
                tube: o,
                spot: n,
                hemi: s,
                area: l,
                areaTextures: h,
                image: d,
                dirIndexOffset: g,
                spotIndexOffset: S,
                areaIndexOffset: x,
                sphereIndexOffset: G
            };
        return M
    }
    function ht(e) {
        var t, r, a, i = 0;
        for (t = 0,
            r = e.length; r > t; t++)
            a = e[t],
                a.castShadow && (a instanceof XG.SphereLight && i++,
                    a instanceof XG.SpotLight && i++,
                    a instanceof XG.AreaLight && i++,
                    (a instanceof XG.DirectionalLight || a instanceof XG.DayLight || a instanceof XG.DayLightCube) && !a.shadowCascade && i++);
        return i
    }
    function dt(e, t) {
        var r = _t.createFramebuffer()
            , a = _t.createTexture();
        _t.activeTexture(_t.TEXTURE0),
            _t.bindTexture(_t.TEXTURE_2D, a),
            _t.texImage2D(_t.TEXTURE_2D, 0, e, 2, 2, 0, e, t, null),
            _t.bindFramebuffer(_t.FRAMEBUFFER, r),
            _t.framebufferTexture2D(_t.FRAMEBUFFER, _t.COLOR_ATTACHMENT0, _t.TEXTURE_2D, a, 0);
        var i = _t.checkFramebufferStatus(_t.FRAMEBUFFER);
        return _t.bindFramebuffer(_t.FRAMEBUFFER, null),
            _t.bindTexture(_t.TEXTURE_2D, null),
            Dr[0] = -1,
            i === _t.FRAMEBUFFER_COMPLETE
    }
    function ut() {
        var e = _t.createFramebuffer()
            , t = _t.createTexture();
        _t.activeTexture(_t.TEXTURE0),
            _t.bindTexture(_t.TEXTURE_2D, t),
            _t.texImage2D(_t.TEXTURE_2D, 0, _t.DEPTH_COMPONENT, 2, 2, 0, _t.DEPTH_COMPONENT, XG.UnsignedIntType, null),
            _t.bindFramebuffer(_t.FRAMEBUFFER, e),
            _t.framebufferTexture2D(_t.FRAMEBUFFER, _t.DEPTH_ATTACHMENT, _t.TEXTURE_2D, t, 0);
        var r = _t.checkFramebufferStatus(_t.FRAMEBUFFER);
        return _t.bindFramebuffer(_t.FRAMEBUFFER, null),
            _t.bindTexture(_t.TEXTURE_2D, null),
            Dr[0] = -1,
            r === _t.FRAMEBUFFER_COMPLETE
    }
    function ct() {
        try {
            var e = {
                alpha: gt,
                premultipliedAlpha: St,
                antialias: xt,
                stencil: Mt,
                depth: yt,
                preserveDrawingBuffer: wt
            };
            if (_t = mt.getContext("webgl", e) || mt.getContext("experimental-webgl", e),
                null === _t)
                throw "Error creating WebGL context."
        } catch (t) {
            console.error(t)
        }
        Tt = _t.getExtension("OES_texture_float"),
            bt = _t.getExtension("OES_texture_half_float"),
            Pt = _t.getExtension("OES_texture_float_linear"),
            Lt = _t.getExtension("OES_texture_half_float_linear"),
            Et = _t.getExtension("OES_standard_derivatives"),
            Vt = _t.getExtension("OES_element_index_uint"),
            Ft = _t.getExtension("EXT_texture_filter_anisotropic") || _t.getExtension("WEBKIT_EXT_texture_filter_anisotropic"),
            It = _t.getExtension("WEBGL_compressed_texture_s3tc") || _t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc"),
            Bt = _t.getExtension("WEBGL_compressed_texture_pvrtc") || _t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc"),
            Ot = _t.getExtension("WEBGL_compressed_texture_atc") || _t.getExtension("WEBKIT_WEBGL_compressed_texture_atc"),
            kt = _t.getExtension("WEBGL_compressed_texture_etc1") || _t.getExtension("WEBKIT_WEBGL_compressed_texture_etc1"),
            Ut = _t.getExtension("WEBGL_depth_texture") || _t.getExtension("WEBKIT_WEBGL_depth_texture"),
            Ht = _t.getExtension("WEBGL_draw_buffers") || _t.getExtension("WEBKIT_EXT_draw_buffers"),
            Nt = _t.getExtension("EXT_frag_depth"),
            Rt = _t.getExtension("EXT_shader_texture_lod"),
            zt = _t.getExtension("WEBGL_debug_shaders"),
            null === Tt && console.log("XG: float textures not supported."),
            null === bt && console.log("XG: half float textures not supported."),
            null === Pt && console.log("XG: linear filtering for float textures not supported."),
            null === Lt && console.log("XG: linear filtering for half float textures not supported."),
            null === Et && console.log("XG: standard derivatives not supported."),
            null === Ft && console.log("XG: anisotropic texture filtering not supported."),
            null === It && console.log("XG: S3TC compressed textures not supported."),
            null === Vt && console.log("XG: 32-bit unsigned integer indices not supported."),
            null === Ut && console.log("XG: depth texture not supported."),
            null === Ht && console.log("XG: multiple render targets not supported."),
            null === Nt && console.log("XG: fragment depth setting not supported."),
            null === Rt && console.log("XG: fragment shader texture LOD not supported.")
    }
    function ft() {
        _t.clearColor(0, 0, 0, 1),
            _t.clearDepth(1),
            _t.clearStencil(0),
            _t.enable(_t.DEPTH_TEST),
            _t.depthFunc(_t.LEQUAL),
            _t.frontFace(_t.CCW),
            _t.cullFace(_t.BACK),
            _t.enable(_t.CULL_FACE),
            _t.enable(_t.BLEND),
            _t.blendEquation(_t.FUNC_ADD),
            _t.blendFunc(_t.SRC_ALPHA, _t.ONE_MINUS_SRC_ALPHA),
            _t.disable(_t.STENCIL_TEST),
            _t.clearColor(Dt.r, Dt.g, Dt.b, Xt)
    }
    function pt() {
        Wt.shadowMapPlugin = new XG.ShadowMapPlugin,
            Wt.addPrePlugin(Wt.shadowMapPlugin)
    }
    e = e || {};
    var mt = void 0 !== e.canvas ? e.canvas : document.createElement("canvas")
        , vt = void 0 !== e.precision ? e.precision : "highp"
        , gt = void 0 !== e.alpha ? e.alpha : !1
        , St = void 0 !== e.premultipliedAlpha ? e.premultipliedAlpha : !0
        , xt = void 0 !== e.antialias ? e.antialias : !1
        , Gt = void 0 !== e.dither ? e.dither : !1
        , Mt = void 0 !== e.stencil ? e.stencil : !0
        , yt = void 0 !== e.depth ? e.depth : !0
        , wt = void 0 !== e.preserveDrawingBuffer ? e.preserveDrawingBuffer : !1
        , Dt = new XG.Color(void 0 !== e.clearColor ? e.clearColor : 0)
        , Xt = void 0 !== e.clearAlpha ? e.clearAlpha : 0
        , Ct = void 0 !== e.scale ? e.scale : 1
        , At = void 0 !== e.tonemapping ? e.tonemapping : XG.SimpleOperator;
    this.brightness = void 0 !== e.brightness ? e.brightness : 1,
        this.whitePoint = void 0 !== e.whitePoint ? e.whitePoint : 1,
        this.domElement = mt,
        this.context = null,
        this.devicePixelRatio = void 0 !== e.devicePixelRatio ? e.devicePixelRatio : void 0 !== window.devicePixelRatio ? window.devicePixelRatio : 1,
        this.autoClear = !0,
        this.autoClearColor = !0,
        this.autoClearDepth = !0,
        this.autoClearStencil = !0,
        this.sortObjects = !0,
        this.autoUpdateObjects = !0,
        this.autoUpdateScene = !0,
        this.autoUpdateView = !0,
        this.gammaInput = !0,
        this.gammaOutput = !1,
        this.physicallyBasedShading = !0,
        this.specularBRDF = XG.GGXBRDF,
        this.shadowMapEnabled = !1,
        this.shadowMapAutoUpdate = !0,
        this.shadowMapType = XG.PCFSoftShadowMap,
        this.shadowMapCullFace = XG.CullFaceFront,
        this.shadowMapDebug = !1,
        this.shadowMapCascade = !1,
        this.shadowMapUseDepthTextures = !1,
        this.shadowMapDepthTextureType = XG.UnsignedIntType,
        this.shadowMapSlopeDepthBias = !1,
        this.shadowMapSlopeScale = 2,
        this.shadowMapSlopeBias = 0,
        this.shadowMapSlopeMax = .001,
        this.maxMorphTargets = 4,
        this.maxMorphNormals = 4,
        this.autoScaleCubemaps = !0,
        this.renderPluginsPre = [],
        this.renderPluginsPost = [],
        this.info = {
            memory: {
                programs: 0,
                geometries: 0,
                textures: 0
            },
            render: {
                calls: 0,
                vertices: 0,
                faces: 0,
                points: 0
            }
        };
    var _t, Tt, bt, Pt, Lt, Et, Ft, Rt, Ut, Nt, It, Bt, Ot, kt, Vt, Ht, zt, Wt = this, jt = [], qt = 0, Kt = null, Zt = null, Yt = -1, Qt = null, Jt = null, $t = 0, er = 0, tr = -1, rr = -1, ar = -1, ir = -1, or = -1, nr = -1, sr = -1, lr = -1, hr = -1, dr = -1, ur = null, cr = null, fr = null, pr = 0, mr = 0, vr = 0, gr = 0, Sr = 0, xr = 0, Gr = {}, Mr = [], yr = {}, wr = [], Dr = [], Xr = new XG.Frustum, Cr = new XG.Matrix4, Ar = new XG.Vector3, _r = new XG.Vector3, Tr = new XG.Vector3, br = new XG.Vector3, Pr = new XG.Vector3, Lr = new XG.Vector3, Er = !0, Fr = {
        directional: {
            length: 0,
            colors: [],
            positionsNorm: [],
            positionsFull: [],
            pars: []
        },
        point: {
            length: 0,
            colors: [],
            positions: [],
            distances: []
        },
        sphere: {
            length: 0,
            colors: [],
            positions: [],
            pars: []
        },
        tube: {
            length: 0,
            colors: [],
            positions0: [],
            positions1: [],
            pars: []
        },
        spot: {
            length: 0,
            colors: [],
            positions: [],
            directions: [],
            pars: []
        },
        area: {
            length: 0,
            colors: [],
            positions: [],
            normals: [],
            rights: [],
            ups: [],
            attenuations: [],
            pars: [],
            textures: []
        },
        hemi: {
            length: 0,
            skyColors: [],
            groundColors: [],
            positions: []
        },
        image: {
            length: 0,
            positions: [],
            sizes: [],
            texturesDiffuse: [],
            texturesSpecular: [],
            texturesMip: [],
            pars: []
        },
        shadowCasters: []
    }, Rr = new Uint8Array([0, 0, 0, 255]);
    ct(),
        ft(),
        this.context = _t;
    {
        var Ur = _t.getParameter(_t.MAX_TEXTURE_IMAGE_UNITS)
            , Nr = _t.getParameter(_t.MAX_VERTEX_TEXTURE_IMAGE_UNITS)
            , Ir = (_t.getParameter(_t.MAX_TEXTURE_SIZE),
                _t.getParameter(_t.MAX_CUBE_MAP_TEXTURE_SIZE))
            , Br = Ft ? _t.getParameter(Ft.MAX_TEXTURE_MAX_ANISOTROPY_EXT) : 0
            , Or = Nr > 0
            , kr = Or && Tt
            , Vr = !!Tt
            , Hr = !!bt
            , zr = !!Pt
            , Wr = !!Lt
            , jr = !!Ut
            , qr = !!Ht
            , Kr = !!Nt
            , Zr = !!Vt
            , Yr = !!Et
            , Qr = !!Rt;
        It || Bt || Ot || kt ? _t.getParameter(_t.COMPRESSED_TEXTURE_FORMATS) : []
    }
    XG.elementIndexUintAvailable = !!Vt;
    {
        var Jr = _t.getShaderPrecisionFormat(_t.VERTEX_SHADER, _t.HIGH_FLOAT)
            , $r = _t.getShaderPrecisionFormat(_t.VERTEX_SHADER, _t.MEDIUM_FLOAT)
            , ea = (_t.getShaderPrecisionFormat(_t.VERTEX_SHADER, _t.LOW_FLOAT),
                _t.getShaderPrecisionFormat(_t.FRAGMENT_SHADER, _t.HIGH_FLOAT))
            , ta = _t.getShaderPrecisionFormat(_t.FRAGMENT_SHADER, _t.MEDIUM_FLOAT);
        _t.getShaderPrecisionFormat(_t.FRAGMENT_SHADER, _t.LOW_FLOAT),
            _t.getShaderPrecisionFormat(_t.VERTEX_SHADER, _t.HIGH_INT),
            _t.getShaderPrecisionFormat(_t.VERTEX_SHADER, _t.MEDIUM_INT),
            _t.getShaderPrecisionFormat(_t.VERTEX_SHADER, _t.LOW_INT),
            _t.getShaderPrecisionFormat(_t.FRAGMENT_SHADER, _t.HIGH_INT),
            _t.getShaderPrecisionFormat(_t.FRAGMENT_SHADER, _t.MEDIUM_INT),
            _t.getShaderPrecisionFormat(_t.FRAGMENT_SHADER, _t.LOW_INT)
    }
    console.log("XG: render target support autodetection START (please ignore following warnings)");
    var ra = dt(_t.RGB, _t.UNSIGNED_BYTE)
        , aa = Tt && dt(_t.RGB, _t.FLOAT)
        , ia = Tt && dt(_t.RGBA, _t.FLOAT)
        , oa = Tt && dt(_t.LUMINANCE, _t.FLOAT)
        , na = Tt && dt(_t.ALPHA, _t.FLOAT)
        , sa = Tt && dt(_t.LUMINANCE_ALPHA, _t.FLOAT)
        , la = bt && dt(_t.RGB, bt.HALF_FLOAT_OES)
        , ha = bt && dt(_t.RGBA, bt.HALF_FLOAT_OES)
        , da = bt && dt(_t.LUMINANCE, bt.HALF_FLOAT_OES)
        , ua = bt && dt(_t.ALPHA, bt.HALF_FLOAT_OES)
        , ca = bt && dt(_t.LUMINANCE_ALPHA, bt.HALF_FLOAT_OES)
        , fa = jr && ut();
    console.log("XG: render target support autodetection END");
    var pa = Jr.precision > 0 && ea.precision > 0
        , ma = $r.precision > 0 && ta.precision > 0;
    "highp" !== vt || pa || (ma ? (vt = "mediump",
        console.warn("XG.ForwardRenderer: highp not supported, using mediump")) : (vt = "lowp",
            console.warn("XG.ForwardRenderer: highp and mediump not supported, using lowp"))),
        "mediump" !== vt || ma || (vt = "lowp",
            console.warn("XG.ForwardRenderer: mediump not supported, using lowp"));
    var va = !1;
    this.getContext = function () {
        return _t
    }
        ,
        this.supportsStandardDerivatives = function () {
            return Yr
        }
        ,
        this.supportsElementIndexUint = function () {
            return Zr
        }
        ,
        this.supportsFloatTextures = function () {
            return Vr
        }
        ,
        this.supportsHalfFloatTextures = function () {
            return Hr
        }
        ,
        this.supportsFloatTexturesLinear = function () {
            return zr
        }
        ,
        this.supportsHalfFloatTexturesLinear = function () {
            return Wr
        }
        ,
        this.supportsVertexTextures = function () {
            return Or
        }
        ,
        this.supportsRGBUnsignedByteRenderTarget = function () {
            return ra
        }
        ,
        this.supportsLuminanceFloatRenderTarget = function () {
            return oa
        }
        ,
        this.supportsAlphaFloatRenderTarget = function () {
            return na
        }
        ,
        this.supportsLuminanceAlphaFloatRenderTarget = function () {
            return sa
        }
        ,
        this.supportsRGBFloatRenderTarget = function () {
            return aa
        }
        ,
        this.supportsRGBAFloatRenderTarget = function () {
            return ia
        }
        ,
        this.supportsLuminanceHalfFloatRenderTarget = function () {
            return da
        }
        ,
        this.supportsAlphaHalfFloatRenderTarget = function () {
            return ua
        }
        ,
        this.supportsLuminanceAlphaHalfFloatRenderTarget = function () {
            return ca
        }
        ,
        this.supportsRGBHalfFloatRenderTarget = function () {
            return la
        }
        ,
        this.supportsRGBAHalfFloatRenderTarget = function () {
            return ha
        }
        ,
        this.supportsDepthOnlyRenderTarget = function () {
            return fa
        }
        ,
        this.supportsDepthTextures = function () {
            return jr
        }
        ,
        this.supportsDrawBuffers = function () {
            return qr
        }
        ,
        this.supportsFragDepth = function () {
            return Kr
        }
        ,
        this.supportsShaderTextureLod = function () {
            return Qr
        }
        ,
        this.getMaxAnisotropy = function () {
            return Br
        }
        ,
        this.getPrecision = function () {
            return vt
        }
        ,
        this.setSize = function (e, t) {
            mt.width = e * this.devicePixelRatio,
                mt.height = t * this.devicePixelRatio,
                mt.style.width = e + "px",
                mt.style.height = t + "px",
                this.setViewport(0, 0, mt.width, mt.height)
        }
        ,
        this.setScale = function (e) {
            Ct = e
        }
        ,
        this.setViewport = function (e, t, r, a) {
            pr = void 0 !== e ? e : 0,
                mr = void 0 !== t ? t : 0,
                vr = void 0 !== r ? r : mt.width,
                gr = void 0 !== a ? a : mt.height,
                _t.viewport(pr, mr, vr, gr)
        }
        ,
        this.setScissor = function (e, t, r, a) {
            _t.scissor(e, t, r, a)
        }
        ,
        this.enableScissorTest = function (e) {
            e ? _t.enable(_t.SCISSOR_TEST) : _t.disable(_t.SCISSOR_TEST)
        }
        ,
        this.setClearColorHex = function (e, t) {
            Dt.setHex(e),
                Xt = t,
                At && Dt.copyTonemapped(Dt, At, Wt.brightness, Wt.whitePoint),
                _t.clearColor(Dt.r, Dt.g, Dt.b, Xt)
        }
        ,
        this.setClearColor = function (e, t) {
            At ? Dt.copyTonemapped(e, At, Wt.brightness, Wt.whitePoint) : Dt.copy(e),
                Xt = t,
                _t.clearColor(Dt.r, Dt.g, Dt.b, Xt)
        }
        ,
        this.getClearColor = function () {
            return Dt
        }
        ,
        this.getClearAlpha = function () {
            return Xt
        }
        ,
        this.clear = function (e, t, r) {
            var a = 0;
            (void 0 === e || e) && (a |= _t.COLOR_BUFFER_BIT),
                (void 0 === t || t) && (a |= _t.DEPTH_BUFFER_BIT),
                (void 0 === r || r) && (a |= _t.STENCIL_BUFFER_BIT),
                _t.clear(a)
        }
        ,
        this.clearTarget = function (e, t, r, a) {
            this.setRenderTarget(e),
                this.clear(t, r, a)
        }
        ,
        this.addPostPlugin = function (e) {
            e.init(this),
                this.renderPluginsPost.push(e)
        }
        ,
        this.addPrePlugin = function (e) {
            e.init(this),
                this.renderPluginsPre.push(e)
        }
        ,
        this.updateShadowMap = function (e, t) {
            Kt = null,
                ar = -1,
                hr = -1,
                dr = -1,
                Qt = -1,
                Yt = -1,
                Er = !0,
                tr = -1,
                rr = -1,
                this.shadowMapPlugin.update(e, t)
        }
        ;
    var ga = function (e) {
        var t = e.program;
        if (void 0 !== t) {
            e.program = void 0;
            var r, a, i, o = !1;
            for (r = 0,
                a = jt.length; a > r; r++)
                if (i = jt[r],
                    i.program === t) {
                    i.usedTimes--,
                        0 === i.usedTimes && (o = !0);
                    break
                }
            if (o === !0) {
                var n = [];
                for (r = 0,
                    a = jt.length; a > r; r++)
                    i = jt[r],
                        i.program !== t && n.push(i);
                jt = n,
                    _t.deleteProgram(t),
                    Wt.info.memory.programs--
            }
        }
    }
        , Sa = function (e) {
            for (var t = 0, r = e.attributesList.length; r > t; t++) {
                var a = e.attributesList[t];
                a.buffer || (a.buffer = _t.createBuffer())
            }
        }
        , xa = function (e) {
            for (var t, r, a = e.dynamic ? _t.DYNAMIC_DRAW : _t.STATIC_DRAW, i = e.attributesList, o = 0, n = i.length; n > o; o++)
                r = i[o],
                    r.needsUpdate && (t = "index" === r.name ? _t.ELEMENT_ARRAY_BUFFER : _t.ARRAY_BUFFER,
                        _t.bindBuffer(t, r.buffer),
                        _t.bufferData(t, r.array, a),
                        r.needsUpdate = !1,
                        e.dynamic || delete r.array)
        }
        , Ga = function (e, t, a) {
            for (var i, o, n, s, l, h = t.virtualAttributesList, d = 0, u = h.length; u > d; d++)
                i = h[d],
                    n = i.mapped,
                    n && (o = e[i.name],
                        0 > o || (s = n.buffer,
                            l = n.itemSize,
                            r(o),
                            _t.bindBuffer(_t.ARRAY_BUFFER, s),
                            _t.vertexAttribPointer(o, l, _t.FLOAT, !1, 0, a * l * 4)))
        }
        , Ma = function (e, t, r, a) {
            for (var i, n = r.numSupportedMorphTargets, s = [], l = e.morphTargetInfluences, h = 0, d = l.length; d > h; h++)
                i = l[h],
                    i > 0 && s.push([i, h]);
            s.length > n ? (s.sort(o),
                s.length = n) : 0 === s.length && s.push([0, 0]),
                e.__morphTargetInfluencesArray || (e.__morphTargetInfluencesArray = new Float32Array(Wt.maxMorphTargets));
            for (var u, c, f = e.__morphTargetInfluencesArray, p = t.virtualAttributes, m = t.attributesList, v = t.morphTargets, g = 0; n > g;)
                s[g] ? (u = s[g][1],
                    c = v[u].index,
                    p["morphTarget" + g].mapped = m[c],
                    p["morphNormal" + g].mapped = m[c + 1],
                    f[g] = l[u]) : f[g] = 0,
                    g++;
            null !== a.uniforms.morphTargetInfluences && _t.uniform1fv(a.uniforms.morphTargetInfluences, f)
        };
    this.renderImmediateGeometry = function (e, t, r) {
        e.hasPositions && !e.__webglVertexBuffer && (e.__webglVertexBuffer = _t.createBuffer()),
            e.hasNormals && !e.__webglNormalBuffer && (e.__webglNormalBuffer = _t.createBuffer()),
            e.hasUvs && !e.__webglUvBuffer && (e.__webglUvBuffer = _t.createBuffer()),
            e.hasColors && !e.__webglColorBuffer && (e.__webglColorBuffer = _t.createBuffer());
        var a = t.attributes;
        e.hasPositions && a.position >= 0 && (_t.bindBuffer(_t.ARRAY_BUFFER, e.__webglVertexBuffer),
            _t.bufferData(_t.ARRAY_BUFFER, e.positionArray, _t.STREAM_DRAW),
            _t.enableVertexAttribArray(a.position),
            _t.vertexAttribPointer(a.position, 3, _t.FLOAT, !1, 0, 0)),
            e.hasNormals && a.normal >= 0 && (_t.bindBuffer(_t.ARRAY_BUFFER, e.__webglNormalBuffer),
                _t.bufferData(_t.ARRAY_BUFFER, e.normalArray, _t.STREAM_DRAW),
                _t.enableVertexAttribArray(a.normal),
                _t.vertexAttribPointer(a.normal, 3, _t.FLOAT, !1, 0, 0)),
            e.hasUvs && a.uv >= 0 && (r.map || r.lightMap || r.bumpMap || r.normalMap || r.bumpDetailMap || r.normalDetailMap || r.normalGlossMap) && (_t.bindBuffer(_t.ARRAY_BUFFER, e.__webglUvBuffer),
                _t.bufferData(_t.ARRAY_BUFFER, e.uvArray, _t.STREAM_DRAW),
                _t.enableVertexAttribArray(a.uv),
                _t.vertexAttribPointer(a.uv, 2, _t.FLOAT, !1, 0, 0)),
            e.hasColors && a.color >= 0 && r.vertexColors && (_t.bindBuffer(_t.ARRAY_BUFFER, e.__webglColorBuffer),
                _t.bufferData(_t.ARRAY_BUFFER, e.colorArray, _t.STREAM_DRAW),
                _t.enableVertexAttribArray(a.color),
                _t.vertexAttribPointer(a.color, 3, _t.FLOAT, !1, 0, 0)),
            _t.drawArrays(_t.TRIANGLES, 0, e.count),
            e.count = 0
    }
        ,
        this.renderGeometry = function (e, i, o) {
            var n = e.program
                , s = n.attributes
                , l = !1
                , h = 16777215 * i.id + n.id;
            h !== Qt && (Qt = h,
                l = !0),
                l && a(),
                o.morphTargetInfluences && e.morphTargets && Ma(o, i, e, n);
            var d, u, c, f, p = i.attributesList;
            if (o instanceof XG.Mesh) {
                var m = i.attributes.index;
                if (m) {
                    var v = i.offsets;
                    v.length > 1 && (l = !0);
                    for (var g = 0, S = v.length; S > g; g++) {
                        var x = v[g];
                        if (l) {
                            for (var G = x.index, M = 0, y = p.length; y > M; M++)
                                f = p[M],
                                    f.attached && (c = f.name,
                                        "index" !== c && (d = s[c],
                                            0 > d || void 0 === d || (u = f.itemSize,
                                                r(d),
                                                _t.bindBuffer(_t.ARRAY_BUFFER, f.buffer),
                                                _t.vertexAttribPointer(d, u, _t.FLOAT, !1, 0, G * u * 4))));
                            _t.bindBuffer(_t.ELEMENT_ARRAY_BUFFER, m.buffer)
                        }
                        Ga(s, i, x.index),
                            t(),
                            _t.drawElements(_t.TRIANGLES, x.count, m.type, x.start * m.typeSize)
                    }
                } else {
                    if (l)
                        for (var g = 0, S = p.length; S > g; g++)
                            f = p[g],
                                f.attached && (d = s[f.name],
                                    0 > d || void 0 === d || (r(d),
                                        _t.bindBuffer(_t.ARRAY_BUFFER, f.buffer),
                                        _t.vertexAttribPointer(d, f.itemSize, _t.FLOAT, !1, 0, 0)));
                    Ga(s, i, 0),
                        t();
                    var w = o instanceof XG.TriangleStrip ? _t.TRIANGLE_STRIP : _t.TRIANGLES
                        , D = i.attributes.position;
                    _t.drawArrays(w, 0, D.numItems / 3)
                }
            } else if (o instanceof XG.Particles) {
                if (l)
                    for (var g = 0, S = p.length; S > g; g++)
                        f = p[g],
                            f.attached && (d = s[f.name],
                                0 > d || void 0 === d || (r(d),
                                    _t.bindBuffer(_t.ARRAY_BUFFER, f.buffer),
                                    _t.vertexAttribPointer(d, f.itemSize, _t.FLOAT, !1, 0, 0)));
                t();
                var D = i.attributes.position;
                _t.drawArrays(_t.POINTS, 0, D.numItems / 3)
            }
        }
        ;
    var ya = function (e, t) {
        for (var r, a, o, n = 0, s = 0, l = e.length; l > s; s++)
            r = e[s],
                a = r.object,
                o = r.geometry,
                r.render = !1,
                r.id = a.id,
                a.visible && a.enabled && ((a instanceof XG.Mesh || a instanceof XG.Particles) && a.frustumCulled && !Xr.contains(a, o) || (T(a, t),
                    d(r),
                    r.render = !0,
                    Wt.sortObjects === !0 && (null !== a.renderDepth ? r.z = a.renderDepth : (Ar.copy(a.matrixWorld.getPosition()),
                        Cr.multiplyVector3(Ar),
                        r.z = Ar.data[2])),
                    n += 1));
        Wt.sortObjects && n > 0 && e.sort(i)
    }
        , wa = function (e, t) {
            for (var r, a, i = 0, o = e.length; o > i; i++)
                r = e[i],
                    a = r.object,
                    r.render = !1,
                    a.visible && a.enabled && (Xr.contains(a, a) || !a.frustumCulled) && (T(a, t),
                        h(r),
                        r.render = !0)
        }
        , Da = function (e) {
            for (var t, r = 0, a = e.length; a > r; r++)
                t = e[r],
                    t.render && d(t)
        }
        , Xa = function (e) {
            for (var t, r = 0, a = e.length; a > r; r++)
                t = e[r],
                    t.render && h(t)
        };
    this.renderCube = function (e, t, r) {
        var a = r.generateMipmaps;
        r.generateMipmaps = !1,
            r.activeCubeFace = 0,
            this.render(e, t.px, r),
            r.activeCubeFace = 1,
            this.render(e, t.nx, r),
            r.activeCubeFace = 2,
            this.render(e, t.py, r),
            r.activeCubeFace = 3,
            this.render(e, t.ny, r),
            r.activeCubeFace = 4,
            this.render(e, t.pz, r),
            r.generateMipmaps = a,
            r.activeCubeFace = 5,
            this.render(e, t.nz, r)
    }
        ,
        this.render = function (e, t, r, a) {
            if (t instanceof XG.Camera == !1)
                return void console.error("XG.ForwardRenderer.render: camera is not an instance of XG.Camera.");
            var i = e.__lights
                , o = e.fog
                , h = e.heightFog;
            Yt = -1,
                Er = !0,
                Dr.length = 0,
                this.autoUpdateScene && e.updateMatrixWorld(),
                this.autoUpdateView && (void 0 === t.parent && t.updateMatrixWorld(),
                    t.matrixWorldInverse.getInverse(t.matrixWorld),
                    Cr.multiply(t.projectionMatrix, t.matrixWorldInverse),
                    Xr.setFromMatrix(Cr)),
                this.autoUpdateObjects && this.initWebGLObjects(e),
                va || (pt(),
                    va = !0),
                n(this.renderPluginsPre, e, t),
                this.setRenderTarget(r),
                (this.autoClear || a) && this.clear(this.autoClearColor, this.autoClearDepth, this.autoClearStencil),
                this.autoUpdateView ? (ya(e.__webglObjects, t),
                    wa(e.__webglObjectsImmediate, t)) : (Da(e.__webglObjects),
                        Xa(e.__webglObjectsImmediate)),
                this.setBlending(XG.NoBlending),
                s(e.__webglObjects, !0, "opaque", t, i, o, h, !1),
                l(e.__webglObjectsImmediate, "opaque", t, i, o, h, !1),
                s(e.__webglObjects, !1, "transparent", t, i, o, h, !0),
                l(e.__webglObjectsImmediate, "transparent", t, i, o, h, !0),
                n(this.renderPluginsPost, e, t),
                r && r.generateMipmaps && r.minFilter !== XG.NearestFilter && r.minFilter !== XG.LinearFilter && ot(r),
                this.setDepthTest(!0),
                this.setDepthWrite(!0)
        }
        ,
        this.renderImmediateObject = function (e, t) {
            var r = e.program;
            Qt = -1,
                Wt.setMaterialFaces(e),
                t.immediateRenderCallback ? t.immediateRenderCallback(r, _t, Xr) : t.render(function (t) {
                    Wt.renderImmediateGeometry(t, r, e)
                })
        }
        ,
        this.initWebGLObjects = function (e) {
            for (e.__webglObjects || (e.__webglObjects = [],
                e.__webglObjectsImmediate = []); e.__objectsAdded.length;)
                u(e.__objectsAdded[0], e),
                    e.__objectsAdded.splice(0, 1);
            for (; e.__objectsRemoved.length;)
                m(e.__objectsRemoved[0], e),
                    e.__objectsRemoved.splice(0, 1);
            for (var t = 0, r = e.__webglObjects.length; r > t; t++)
                p(e.__webglObjects[t].object)
        }
        ,
        this.initMaterial = function (e, t, r, a, i) {
            var o;
            e instanceof XG.EmissiveMaterial ? o = "emissive" : e instanceof XG.PhongMaterial ? o = "phong" : e instanceof XG.DynamicParticleMaterial && (o = "dynamicParticle"),
                o && g(e, XG.ShaderLib[o]);
            var n, s, l = lt(t), h = ht(t), d = st(a), u = {
                map: !!e.map,
                lightMap: !!e.lightMap,
                bumpMap: !!e.bumpMap,
                normalMap: !!e.normalMap,
                normalGlossMap: !!e.normalGlossMap,
                bumpDetailMap: !!e.bumpDetailMap,
                normalDetailMap: !!e.normalDetailMap,
                glossMap: !!e.glossMap,
                specularMap: !!e.specularMap,
                vertexColors: e.vertexColors,
                fog: r,
                useFog: e.fog,
                isParticle: e.particle,
                sizeAttenuation: e.particle && e.particleSizeAttenuation,
                interpolateParticleFrames: e.particle && e.interpolateFrames && e.numFrames > 1,
                skinning: e.skinning,
                maxBones: d,
                useVertexTexture: kr && a && a.useVertexTexture,
                boneTextureWidth: a && a.boneTextureWidth,
                boneTextureHeight: a && a.boneTextureHeight,
                morphTargets: e.morphTargets && this.maxMorphTargets > 0,
                morphNormals: e.morphNormals && this.maxMorphNormals > 0,
                maxMorphTargets: this.maxMorphTargets,
                maxMorphNormals: this.maxMorphNormals,
                maxDirLights: l.directional,
                maxPointLights: l.point,
                maxSphereLights: l.sphere,
                maxTubeLights: l.tube,
                maxSpotLights: l.spot,
                maxHemiLights: l.hemi,
                maxAreaLights: l.area,
                areaTextures: l.areaTextures > 0,
                maxImageLights: l.image,
                maxShadows: h,
                shadowMapEnabled: this.shadowMapEnabled && a.receiveShadow && h > 0,
                shadowMapType: this.shadowMapType,
                shadowMapDebug: this.shadowMapDebug,
                shadowMapCascade: this.shadowMapCascade,
                areaIndexOffset: l.areaIndexOffset,
                spotIndexOffset: l.spotIndexOffset,
                dirIndexOffset: l.dirIndexOffset,
                sphereIndexOffset: l.sphereIndexOffset,
                alphaTest: e.alphaTest,
                metal: e.metal,
                parallax: e.parallax,
                parallaxRefineSteps: e.parallaxRefineSteps,
                wrapAround: e.wrapAround,
                wrapAroundSkin: e.wrapAroundSkin,
                doubleSided: e.side === XG.DoubleSide,
                flipSided: e.side === XG.BackSide,
                osxHack: navigator.platform.toLowerCase().indexOf("mac") >= 0
            }, c = {
                position: !0,
                normal: !0,
                uv: !0,
                uv2: !0,
                tangent: !0,
                color: !0
            };
            for (n = 0; n < this.maxMorphTargets; n++)
                c["morphTarget" + n] = !0;
            for (n = 0; n < this.maxMorphNormals; n++)
                c["morphNormal" + n] = !0;
            if (i) {
                for (s in i.attributes)
                    c[s] = !0;
                for (s in i.virtualAttributes)
                    c[s] = !0
            }
            var f = {
                viewMatrix: !0,
                viewInverseMatrix: !0,
                modelViewMatrix: !0,
                projectionMatrix: !0,
                normalMatrix: !0,
                modelMatrix: !0,
                cameraPosition: !0,
                morphTargetInfluences: !0
            };
            u.useVertexTexture ? f.boneTexture = !0 : f.boneGlobalMatrices = !0;
            for (s in e.uniforms)
                f[s] = !0;
            e.program = O(o, e, f, c, u);
            var p = e.program.uniforms;
            e.uniformsListUnique = [],
                e.uniformsListShared = [];
            for (var m in e.uniforms) {
                var v = p[m];
                if (v) {
                    var S = e.uniforms[m]
                        , x = [S, v];
                    S.shared ? e.uniformsListShared.push(x) : e.uniformsListUnique.push(x)
                }
            }
            if (e.morphTargets) {
                var G = e.program.attributes;
                for (e.numSupportedMorphTargets = 0,
                    n = 0; n < this.maxMorphTargets; n++)
                    G["morphTarget" + n] >= 0 && e.numSupportedMorphTargets++
            }
        }
        ,
        this.setProgram = function (e, t, r, a, i, o, n) {
            $t = 0,
                i.needsUpdate && (i.program && ga(i),
                    Wt.initMaterial(i, t, r, o, n),
                    i.needsUpdate = !1);
            var s = !1
                , l = !1
                , h = i.program;
            h !== Kt && (_t.useProgram(h),
                Kt = h,
                s = !0,
                l = !0),
                i.id !== Yt && (Yt = i.id,
                    s = !0);
            var d = h.uniforms
                , u = i.uniforms;
            if (i.skinning)
                if (kr && o.useVertexTexture) {
                    if (null !== d.boneTexture) {
                        var c = A();
                        _t.uniform1i(d.boneTexture, c),
                            Wt.setTexture(o.boneTexture, c)
                    }
                } else
                    null !== d.boneGlobalMatrices && _t.uniformMatrix4fv(d.boneGlobalMatrices, !1, o.boneMatrices);
            if (!l && e === Jt || null === d.projectionMatrix || (_t.uniformMatrix4fv(d.projectionMatrix, !1, e.projectionMatrix.elements),
                e !== Jt && (Jt = e)),
                l) {
                if (r && i.fog && G(u, r, e),
                    a && i.defines && i.defines.USE_HEIGHT_FOG && M(u, a),
                    i.lights && (Er && (U(t, e),
                        Er = !1),
                        w(u, Fr)),
                    o.receiveShadow && !i._shadowPass && u.shadowMatrix && null !== d.shadowMatrix && X(u, Fr.shadowCasters),
                    null !== d.viewMatrix && _t.uniformMatrix4fv(d.viewMatrix, !1, e.matrixWorldInverse.elements),
                    null !== d.viewInverseMatrix && _t.uniformMatrix4fv(d.viewInverseMatrix, !1, e.matrixWorld.elements),
                    null !== d.cameraPosition) {
                    var f = e.matrixWorld.getPosition();
                    _t.uniform3fv(d.cameraPosition, f.data)
                }
                _(i.uniformsListShared),
                    er = $t
            } else
                $t = er;
            return s && (i.particle && x(u, i, e),
                (i instanceof XG.EmissiveMaterial || i instanceof XG.PhongMaterial || i instanceof XG.DynamicParticleMaterial) && S(u, i),
                i instanceof XG.PhongMaterial && y(u, i),
                _(i.uniformsListUnique)),
                C(d, o),
                h
        }
        ,
        this.setFaceCulling = function (e, t) {
            e === XG.CullFaceNone ? _t.disable(_t.CULL_FACE) : (_t.frontFace(t === XG.FrontFaceDirectionCW ? _t.CW : _t.CCW),
                _t.cullFace(e === XG.CullFaceBack ? _t.BACK : e === XG.CullFaceFront ? _t.FRONT : _t.FRONT_AND_BACK),
                _t.enable(_t.CULL_FACE))
        }
        ,
        this.setMaterialFaces = function (e) {
            var t = e.side === XG.DoubleSide
                , r = e.side === XG.BackSide;
            tr !== t && (t ? _t.disable(_t.CULL_FACE) : _t.enable(_t.CULL_FACE),
                tr = t),
                rr !== r && (_t.frontFace(r ? _t.CW : _t.CCW),
                    rr = r)
        }
        ,
        this.setDepthTest = function (e) {
            hr !== e && (e ? _t.enable(_t.DEPTH_TEST) : _t.disable(_t.DEPTH_TEST),
                hr = e)
        }
        ,
        this.setDepthWrite = function (e) {
            dr !== e && (_t.depthMask(e),
                dr = e)
        }
        ,
        this.setPolygonOffset = function (e, t, r) {
            ur !== e && (e ? _t.enable(_t.POLYGON_OFFSET_FILL) : _t.disable(_t.POLYGON_OFFSET_FILL),
                ur = e),
                (cr !== t || fr !== r) && (_t.polygonOffset(t, r),
                    cr = t,
                    fr = r)
        }
        ,
        this.setBlending = function (e, t, r, a, i, o) {
            e !== ar && (e === XG.NoBlending ? _t.disable(_t.BLEND) : e === XG.AdditiveBlending ? (_t.enable(_t.BLEND),
                _t.blendEquation(_t.FUNC_ADD),
                _t.blendFunc(_t.SRC_ALPHA, _t.ONE)) : e === XG.SubtractiveBlending ? (_t.enable(_t.BLEND),
                    _t.blendEquation(_t.FUNC_ADD),
                    _t.blendFunc(_t.ZERO, _t.ONE_MINUS_SRC_COLOR)) : e === XG.MultiplyBlending ? (_t.enable(_t.BLEND),
                        _t.blendEquation(_t.FUNC_ADD),
                        _t.blendFunc(_t.ZERO, _t.SRC_COLOR)) : e === XG.CustomBlending ? _t.enable(_t.BLEND) : (_t.enable(_t.BLEND),
                            _t.blendEquationSeparate(_t.FUNC_ADD, _t.FUNC_ADD),
                            _t.blendFuncSeparate(_t.SRC_ALPHA, _t.ONE_MINUS_SRC_ALPHA, _t.ONE, _t.ONE_MINUS_SRC_ALPHA)),
                ar = e),
                e === XG.CustomBlending ? (t !== ir && (_t.blendEquation(t),
                    ir = t),
                    (r !== or || a !== nr || i !== sr || o !== lr) && (_t.blendFuncSeparate(r, a, i, o),
                        or = r,
                        nr = a,
                        sr = i,
                        lr = o)) : (ir = null,
                            or = null,
                            nr = null,
                            sr = null,
                            lr = null)
        }
        ,
        this.setTexture = function (e, t) {
            e instanceof XG.Texture && (e.__webglInit || (e.__webglInit = !0,
                e.__webglTexture = _t.createTexture(),
                Wt.info.memory.textures++,
                _t.activeTexture(_t.TEXTURE0 + t),
                _t.bindTexture(_t.TEXTURE_2D, e.__webglTexture),
                Dr[t] = e.id,
                _t.texImage2D(_t.TEXTURE_2D, 0, _t.RGBA, 1, 1, 0, _t.RGBA, _t.UNSIGNED_BYTE, Rr)),
                e.needsUpdate && W(e, t)),
                Dr[t] !== e.id && e.__webglTexture && (_t.activeTexture(_t.TEXTURE0 + t),
                    _t.bindTexture(_t.TEXTURE_2D, e.__webglTexture),
                    Dr[t] = e.id)
        }
        ,
        this.setRenderTarget = function (e) {
            {
                var t, r, a, i, o, n = e instanceof XG.RenderTargetCube;
                e instanceof XG.RenderTargetArray
            }
            e ? (it(e),
                t = n ? e.__webglFramebuffer[e.activeCubeFace] : e.__webglFramebuffer,
                r = e.width,
                a = e.height,
                i = 0,
                o = 0) : (t = null,
                    r = vr,
                    a = gr,
                    i = pr,
                    o = mr),
                t !== Zt && (_t.bindFramebuffer(_t.FRAMEBUFFER, t),
                    _t.viewport(i, o, r, a),
                    Zt = t),
                Sr = r,
                xr = a
        }
        ,
        void 0 !== e.width && void 0 !== e.height && this.setSize(e.width, e.height)
}

XG.DeferredRenderer = function (e) {
    var t = this
        , r = void 0 !== e.width ? e.width : 800
        , a = void 0 !== e.height ? e.height : 600
        , i = void 0 !== e.scale ? e.scale : 1
        , o = Math.floor(i * r)
        , n = Math.floor(i * a)
        , s = void 0 !== e.tonemapping ? e.tonemapping : XG.SimpleOperator
        , l = void 0 !== e.antialias ? e.antialias : !1
        , h = void 0 !== e.dither ? e.dither : !1
        , d = void 0 !== e.useMultipleRenderTargets ? e.useMultipleRenderTargets : !1
        , u = void 0 !== e.specularBRDF ? e.specularBRDF : XG.GGXBRDF;
    t.brightness = void 0 !== e.brightness ? e.brightness : 1,
        t.whitePoint = void 0 !== e.whitePoint ? e.whitePoint : 1,
        this.renderer = e.renderer,
        void 0 === this.renderer && (this.renderer = new XG.ForwardRenderer({
            alpha: !1,
            antialias: !1,
            depth: !1,
            stencil: !1,
            tonemapping: THREE.NoToneMapping,//XG.NoOperator,
            scale: i
        }),
            this.renderer.setSize(r, a),
            this.renderer.setClearColorHex(0, 0),
            this.renderer.gammaInput = !0,
            this.renderer.gammaOutput = !1,
            this.renderer.specularBRDF = u,
            this.renderer.autoClear = !1);
    var c = this.renderer.devicePixelRatio;
    o = Math.floor(o * c),
        n = Math.floor(n * c),
        this.domElement = this.renderer.domElement,
        this.shadowMapEnabled = !1,
        this.shadowMapAutoUpdate = !0,
        this.shadowMapType = THREE.PCFSoftShadowMap,
        this.shadowMapSlopeDepthBias = !1,
        this.shadowMapSlopeScale = 2,
        this.shadowMapSlopeBias = 0,
        this.shadowMapSlopeMax = .001,
        this.shadowMapProjectionBias = 1e-5,
        this.shadowMapCullFace = THREE.CullFaceFront,
        this.shadowMapUseDepthTextures = !1,
        this.shadowMapDepthTextureType = XG.UnsignedIntType,
        this.shadowMapDepthTextureBias = 0,
        this.shadowMapCascadeUpdateThreshold = 2,
        this.shadowMapCascadeUpdateModulo = 2,
        this.shadowMapDebug = !1,
        this.transparentShadows = !1,
        this.particlesOffscreen = !1,
        this.particlesOffscreenScale = .5,
        this.particlesOit = !1,
        this.particlesShadows = !1,
        this.ssaoEnabled = !1,
        this.ssaoScale = .5,
        this.bloomEnabled = !1,
        this.bloomScale = .25,
        this.bloomStrength = 1,
        this.bloomThreshold = 1,
        this.dofEnabled = !1,
        this.dofFancy = !1,
        this.dofPhysical = !0,
        this.dofLensFstop = 4,
        this.dofLensFocalLength = 50,
        this.dofLensBlurScale = 50,
        this.dofLensMaxCoc = 1,
        this.dofLensApertureSides = 7,
        this.dofDebug = !1,
        this.dofAutofocus = !1,
        this.dofAutofocusPoint = new XG.Vector2(.5, .5),
        this.dofFocusDistance = 1,
        this.dofFocusWidth = 1,
        this.dofFocusRampWidth = 2,
        this.dofMaxBlur = .2,
        this.fogEnabled = !1,
        this.fogColor = new XG.Color(0),
        this.fogStrength = .1,
        this.fogStart = 100,
        this.specularMipFix = !1,
        this.useDepthTexture = !1,
        d && !this.renderer.supportsDrawBuffers() && (console.warn("XG.DeferredRenderer: can't use multiple render targets, falling back to multipass."),
            d = !1);
    var f, p, m, v, g, S, x, G, M, y, w, D, X, C, A, _, T, b, P, L, E, F, R, U, N, I, B, O, k, V, H, z, W, j = !1,
        q = this.renderer.context, K = new XG.Projector, Z = new XG.Vector3, Y = new XG.Vector3, Q = new XG.Color(0),
        J = new XG.Color(16777215), $ = new XG.Vector3(1, 1, 1), et = XG.DeferredShaders.combined, tt = XG.DeferredShaders.color,
        rt = XG.DeferredShaders.depth, at = XG.DeferredShaders.normalDepth, it = XG.DeferredShaders.composite, ot = [],
        nt = new XG.Color, st = 0, lt = [], ht = [],
        dt = new XG.ShaderMaterial({
            uniforms: XG.UniformsUtils.clone(at.uniforms),
            vertexShader: at.vertexShader,
            fragmentShader: at.fragmentShader,
            blending: THREE.NoBlending
        }), ut = new XG.ShaderMaterial({
            uniforms: XG.UniformsUtils.clone(rt.uniforms),
            vertexShader: rt.vertexShader,
            fragmentShader: rt.fragmentShader,
            blending: THREE.NoBlending
        }), ct = {}, ft = {}, pt = {}, mt = {}, vt = 0, gt = function (e, r) {
            var a = XG.UniformsUtils.clone(et.uniforms)
                , i = {
                    USE_MAP: !!e.map,
                    USE_LIGHTMAP: !!e.lightMap,
                    USE_BUMPMAP: !!e.bumpMap,
                    USE_NORMALMAP: !!e.normalMap,
                    USE_NORMALGLOSSMAP: !!e.normalGlossMap,
                    USE_GLOSSMAP: !!e.glossMap,
                    USE_BUMPDETAILMAP: !!e.bumpDetailMap,
                    USE_NORMALDETAILMAP: !!e.normalDetailMap,
                    USE_SPECULARMAP: !!e.specularMap,
                    USE_PARALLAX: !!e.parallax,
                    PARTICLE: e.particle,
                    USE_PARTICLE_SIZEATTENUATION: e.particle && e.particleSizeAttenuation,
                    TEXTURE_DEPTH: t.useDepthTexture
                };
            e.parallax && e.parallaxRefineSteps > 0 && (i.PARALLAX_REFINE_STEPS = e.parallaxRefineSteps.toFixed(0).toString());
            var n = {
                WEBGL_draw_buffers: !0
            };
            (i.USE_BUMPMAP || i.USE_NORMALMAP || i.USE_NORMALGLOSSMAP || i.USE_NORMALDETAILMAP || i.USE_BUMPDETAILMAP) && (n.OES_standard_derivatives = !0);
            var s = new XG.ShaderMaterial({
                fragmentShader: et.fragmentShader,
                vertexShader: et.vertexShader,
                uniforms: a,
                defines: i,
                extensions: n,
                blending: THREE.NoBlending
            })
                , l = void 0 !== e.color ? e.color : J
                , h = void 0 !== e.specular ? e.specular : Q
                , d = void 0 !== e.wrapRGB ? e.wrapRGB : $
                , u = void 0 !== e.shininess ? e.shininess : 1
                , c = void 0 !== e.wrapAround ? e.wrapAround ? -1 : 1 : 1;
            if (a.diffuse.value.setRGBA(l, c),
                a.specular.value.setRGBA(h, u),
                a.wrapRGB.value.copy(d),
                a.map.value = e.map,
                e.lightMap && (a.lightMap.value = e.lightMap),
                e.bumpMap && (a.bumpMap.value = e.bumpMap,
                    a.bumpScale.value = e.bumpScale),
                (e.normalMap || e.normalGlossMap) && (a.normalMap.value = e.normalGlossMap ? e.normalGlossMap : e.normalMap,
                    a.normalScale.value.copy(e.normalScale)),
                e.bumpDetailMap && (a.bumpDetailMap.value = e.bumpDetailMap),
                e.normalDetailMap && (a.normalDetailMap.value = e.normalDetailMap),
                (e.bumpDetailMap || e.normalDetailMap) && a.detailRepeatScale.value.set(e.detailRepeat.x, e.detailRepeat.y, e.detailScale),
                e.specularMap && (a.specularMap.value = e.specularMap),
                e.glossMap && (a.glossMap.value = e.glossMap),
                e.particle && (a.particleSize.value = e.particleSize,
                    a.screenWidth.value = o),
                e.particle && e.particleSizeAttenuation && lt.push({
                    material: s
                }),
                e.parallax && (a.parallaxScale.value = e.parallaxScale),
                s.vertexColors = e.vertexColors,
                s.morphTargets = e.morphTargets,
                s.morphNormals = e.morphNormals,
                s.skinning = e.skinning,
                s.alphaTest = e.alphaTest,
                s.side = e.side,
                s.visible = e.visible,
                void 0 !== r) {
                var f = r.offset
                    , p = r.repeat;
                a.offsetRepeat.value.set(f.data[0], f.data[1], p.data[0], p.data[1])
            }
            return s
        }, St = function (e, t) {
            var r = XG.UniformsUtils.clone(tt.uniforms)
                , a = {
                    USE_MAP: !!e.map,
                    USE_LIGHTMAP: !!e.lightMap,
                    USE_SPECULARMAP: !!e.specularMap,
                    USE_NORMALGLOSSMAP: !!e.normalGlossMap,
                    USE_GLOSSMAP: !!e.glossMap,
                    USE_BUMPMAP: !!e.bumpMap && e.parallax,
                    USE_PARALLAX: !!e.parallax,
                    PARTICLE: e.particle,
                    USE_PARTICLE_SIZEATTENUATION: e.particle && e.particleSizeAttenuation
                };
            e.parallax && e.parallaxRefineSteps > 0 && (a.PARALLAX_REFINE_STEPS = e.parallaxRefineSteps.toFixed(0).toString());
            var i = {};
            (a.USE_BUMPMAP || a.USE_PARALLAX) && (i.OES_standard_derivatives = !0);
            var n = new XG.ShaderMaterial({
                fragmentShader: tt.fragmentShader,
                vertexShader: tt.vertexShader,
                uniforms: r,
                defines: a,
                extensions: i
            })
                , s = void 0 !== e.color ? e.color : J
                , l = void 0 !== e.specular ? e.specular : Q
                , h = void 0 !== e.wrapRGB ? e.wrapRGB : $
                , d = void 0 !== e.shininess ? e.shininess : 1
                , u = void 0 !== e.wrapAround ? e.wrapAround ? -1 : 1 : 1;
            if (r.diffuse.value.setRGBA(s, u),
                r.specular.value.setRGBA(l, d),
                r.wrapRGB.value.copy(h),
                r.map.value = e.map,
                e.lightMap && (r.lightMap.value = e.lightMap),
                e.specularMap && (r.specularMap.value = e.specularMap),
                e.glossMap && (r.glossMap.value = e.glossMap),
                e.normalGlossMap && (r.normalMap.value = e.normalGlossMap),
                e.particle && (r.particleSize.value = e.particleSize,
                    r.screenWidth.value = o),
                e.particle && e.particleSizeAttenuation && lt.push({
                    material: n
                }),
                e.parallax && (r.parallaxScale.value = e.parallaxScale,
                    r.bumpMap.value = e.bumpMap),
                n.vertexColors = e.vertexColors,
                n.morphTargets = e.morphTargets,
                n.morphNormals = e.morphNormals,
                n.skinning = e.skinning,
                n.alphaTest = e.alphaTest,
                n.side = e.side,
                n.visible = e.visible,
                void 0 !== t) {
                var c = t.offset
                    , f = t.repeat;
                r.offsetRepeat.value.set(c.data[0], c.data[1], f.data[0], f.data[1])
            }
            return n
        }, xt = function (e, t) {
            var r = {
                USE_BUMPMAP: !!e.bumpMap,
                USE_NORMALMAP: !!e.normalMap,
                USE_NORMALGLOSSMAP: !!e.normalGlossMap,
                USE_BUMPDETAILMAP: !!e.bumpDetailMap,
                USE_NORMALDETAILMAP: !!e.normalDetailMap,
                USE_PARALLAX: !!e.parallax,
                PARTICLE: e.particle,
                USE_PARTICLE_SIZEATTENUATION: e.particle && e.particleSizeAttenuation
            };
            e.parallax && e.parallaxRefineSteps > 0 && (r.PARALLAX_REFINE_STEPS = e.parallaxRefineSteps.toFixed(0).toString());
            var a = {};
            if ((r.USE_BUMPMAP || r.USE_NORMALMAP || r.USE_NORMALGLOSSMAP || r.USE_NORMALDETAILMAP || r.USE_BUMPDETAILMAP || r.USE_PARALLAX) && (a.OES_standard_derivatives = !0),
                e.morphTargets || e.skinning || e.bumpMap || e.normalMap || e.alphaTest || e.particle) {
                var i = XG.UniformsUtils.clone(at.uniforms)
                    , n = new XG.ShaderMaterial({
                        uniforms: i,
                        vertexShader: at.vertexShader,
                        fragmentShader: at.fragmentShader,
                        blending: THREE.NoBlending
                    });
                if (n.morphTargets = e.morphTargets,
                    n.morphNormals = e.morphNormals,
                    n.skinning = e.skinning,
                    e.bumpMap && (i.bumpMap.value = e.bumpMap,
                        i.bumpScale.value = e.bumpScale),
                    (e.normalMap || e.normalGlossMap) && (i.normalMap.value = e.normalGlossMap ? e.normalGlossMap : e.normalMap,
                        i.normalScale.value.copy(e.normalScale)),
                    e.bumpDetailMap && (i.bumpDetailMap.value = e.bumpDetailMap),
                    e.normalDetailMap && (i.normalDetailMap.value = e.normalDetailMap),
                    (e.bumpDetailMap || e.normalDetailMap) && i.detailRepeatScale.value.set(e.detailRepeat.x, e.detailRepeat.y, e.detailScale),
                    void 0 !== t) {
                    var s = t.offset
                        , l = t.repeat;
                    i.offsetRepeat.value.set(s.data[0], s.data[1], l.data[0], l.data[1])
                }
                e.alphaTest && e.map && (i.alphaMap.value = e.map),
                    e.particle && (i.particleSize.value = e.particleSize,
                        i.screenWidth.value = o,
                        e.particleSizeAttenuation && lt.push({
                            material: n
                        })),
                    e.parallax && (i.parallaxScale.value = e.parallaxScale)
            } else
                var n = dt.clone();
            return n.defines = r,
                n.extensions = a,
                n.vertexColors = e.vertexColors,
                n.side = e.side,
                n.alphaTest = e.alphaTest,
                n.visible = e.visible,
                n
        }, Gt = function (e, r) {
            var a = {
                PARTICLE: e.particle,
                USE_PARTICLE_SIZEATTENUATION: e.particle && e.particleSizeAttenuation,
                SLOPE_DEPTH_BIAS: t.shadowMapSlopeDepthBias,
                DEPTH_TEXTURES: t.shadowMapUseDepthTextures && t.renderer.supportsDepthTextures()
            }
                , i = {};
            if (a.SLOPE_DEPTH_BIAS && !a.DEPTH_TEXTURES && (i.OES_standard_derivatives = !0),
                e.morphTargets || e.skinning || e.alphaTest || e.particle) {
                var n = XG.UniformsUtils.clone(rt.uniforms)
                    , s = new XG.ShaderMaterial({
                        uniforms: n,
                        vertexShader: rt.vertexShader,
                        fragmentShader: rt.fragmentShader,
                        blending: THREE.NoBlending
                    });
                if (s.morphTargets = e.morphTargets,
                    s.skinning = e.skinning,
                    void 0 !== r) {
                    var l = r.offset
                        , h = r.repeat;
                    n.offsetRepeat.value.set(l.data[0], l.data[1], h.data[0], h.data[1])
                }
                e.alphaTest && e.map && (n.alphaMap.value = e.map),
                    e.particle && (n.particleSize.value = e.particleSize,
                        n.screenWidth.value = o,
                        e.particleSizeAttenuation && lt.push({
                            material: s
                        }))
            } else
                var s = ut.clone();
            return t.shadowMapSlopeDepthBias && (s.uniforms.slopeScale.value = t.shadowMapSlopeScale,
                s.uniforms.slopeBias.value = t.shadowMapSlopeBias,
                s.uniforms.slopeMax.value = t.shadowMapSlopeMax),
                s.defines = a,
                s.extensions = i,
                s.vertexColors = e.vertexColors,
                s.alphaTest = e.alphaTest,
                s.visible = e.visible,
                s.side = t.shadowMapCullFace === THREE.CullFaceFront ? THREE.BackSide : THREE.FrontSide,
                s
        }, Mt = function (e) {
            var t = e.properties
                , r = wt(e.materials);
            t.combinedMaterials = r.combinedMaterials,
                t.colorMaterials = r.colorMaterials,
                t.depthMaterials = r.depthMaterials,
                t.normalDepthMaterials = r.normalDepthMaterials,
                t.forwardMaterials = e.materials,
                t.deferredInitialized = !0,
                t.deferredNeedsUpdate = !1
        }, yt = function (e) {
            var t;
            return e.map ? t = e.map : e.lightMap ? t = e.lightMap : e.specularMap ? t = e.specularMap : e.glossMap ? t = e.glossMap : e.normalGlossMap ? t = e.normalGlossMap : e.normalMap ? t = e.normalMap : e.bumpMap && (t = e.bumpMap),
                t
        }, wt = function (e) {
            for (var t = {
                combinedMaterials: [],
                colorMaterials: [],
                depthMaterials: [],
                normalDepthMaterials: []
            }, r = 0, a = e.length; a > r; r++) {
                var i = e[r]
                    , o = yt(i);
                if (d) {
                    void 0 === ct[i.id] && (ct[i.id] = gt(i, o));
                    var n = ct[i.id];
                    t.combinedMaterials.push(n)
                } else {
                    void 0 === ft[i.id] && (ft[i.id] = St(i, o));
                    var s = ft[i.id];
                    t.colorMaterials.push(s),
                        void 0 === pt[i.id] && (pt[i.id] = xt(i, o));
                    var l = pt[i.id];
                    t.normalDepthMaterials.push(l)
                }
                void 0 === mt[i.id] && (mt[i.id] = Gt(i, o));
                var h = mt[i.id];
                t.depthMaterials.push(h)
            }
            return t
        }, Dt = function (e) {
            for (var t, r, a, i = e.properties, o = i.forwardMaterials, n = i.combinedMaterials, s = i.colorMaterials, l = i.depthMaterials, h = i.normalDepthMaterials, u = 0, c = o.length; c > u; u++) {
                var f = o[u]
                    , p = f.visible
                    , m = yt(f)
                    , v = l[u];
                if (v.visible = p,
                    a = v.uniforms,
                    d) {
                    var g = n[u];
                    g.visible = p,
                        t = g.uniforms
                } else {
                    var S = s[u]
                        , x = h[u];
                    S.visible = p,
                        x.visible = p,
                        t = S.uniforms,
                        r = x.uniforms
                }
                if (t.map.value = f.map,
                    f instanceof XG.PhongMaterial) {
                    var G = f.wrapAround ? -1 : 1
                        , M = f.shininess
                        , y = f.color
                        , w = f.specular
                        , D = f.wrapRGB;
                    t.diffuse.value.setRGBA(y, G),
                        t.specular.value.setRGBA(w, M),
                        t.wrapRGB.value.copy(D),
                        t.lightMap.value = f.lightMap,
                        t.specularMap.value = f.specularMap,
                        t.glossMap.value = f.glossMap,
                        t.bumpMap.value = f.bumpMap,
                        t.normalMap.value = f.normalGlossMap ? f.normalGlossMap : f.normalMap,
                        t.parallaxScale.value = f.parallaxScale,
                        d ? (t.bumpDetailMap.value = f.bumpDetailMap,
                            t.normalDetailMap.value = f.normalDetailMap,
                            t.detailRepeatScale.value.set(f.detailRepeat.x, f.detailRepeat.y, f.detailScale),
                            t.normalScale.value.copy(f.normalScale),
                            t.bumpScale.value = f.bumpScale) : (r.bumpMap.value = f.bumpMap,
                                r.normalMap.value = f.normalGlossMap ? f.normalGlossMap : f.normalMap,
                                r.bumpDetailMap.value = f.bumpDetailMap,
                                r.normalDetailMap.value = f.normalDetailMap,
                                r.detailRepeatScale.value.set(f.detailRepeat.x, f.detailRepeat.y, f.detailScale),
                                r.normalScale.value.copy(f.normalScale),
                                r.bumpScale.value = f.bumpScale,
                                r.parallaxScale.value = f.parallaxScale,
                                f.alphaTest && f.map && (r.alphaMap.value = f.map)),
                        f.alphaTest && f.map && (a.alphaMap.value = f.map)
                }
                if (m) {
                    var X = m.offset
                        , C = m.repeat;
                    t.offsetRepeat.value.set(X.data[0], X.data[1], C.data[0], C.data[1]),
                        a.offsetRepeat.value.set(X.data[0], X.data[1], C.data[0], C.data[1]),
                        d || r.offsetRepeat.value.set(X.data[0], X.data[1], C.data[0], C.data[1])
                }
            }
            i.deferredNeedsUpdate = !1
        }, Xt = function (e) {
            var r, a, i, o, n, s, l, h = e.__objects, d = e.__lights;
            for (r = 0,
                a = h.length; a > r; r++)
                n = h[r],
                    l = n.properties,
                    n.materials && (l.deferredInitialized ? l.deferredNeedsUpdate && Dt(n) : Mt(n));
            for (r = 0,
                a = d.length; a > r; r++)
                s = d[r],
                    s.properties.deferredInitialized || (s instanceof XG.PointLight ? (i = new XG.PointLightProxy(s, t),
                        o = s.distance > 0 ? V : k) : s instanceof XG.SphereLight ? (i = new XG.SphereLightProxy(s, t),
                            o = s.distance > 0 ? V : k) : s instanceof XG.TubeLight ? (i = new XG.TubeLightProxy(s, t),
                                o = k) : s instanceof XG.SpotLight ? (i = new XG.SpotLightProxy(s, t),
                                    o = k) : s instanceof XG.DirectionalLight ? (i = new XG.DirectionalLightProxy(s, t),
                                        o = k) : s instanceof XG.HemisphereLight ? (i = new XG.HemisphereLightProxy(s, t),
                                            o = k) : s instanceof XG.DayLight ? (i = new XG.DayLightProxy(s, t),
                                                o = k) : s instanceof XG.DayLightCube ? (i = new XG.DayLightCubeProxy(s, t),
                                                    o = k) : s instanceof XG.AreaLight ? (i = new XG.AreaLightProxy(s, t),
                                                        o = k) : s instanceof XG.ImageLight && (i = new XG.ImageLightProxy(s, t),
                                                            o = s.local ? V : k),
                        i && (o.add(i),
                            ht.push(i)),
                        s.castShadow && H.properties.shadowCasters.push(s),
                        s.properties.deferredInitialized = !0)
        }, Ct = function (e, t, r, a, i, o) {
            for (var n = 0, s = e.length; s > n; n++) {
                var l = e[n];
                l.blending = t,
                    t === THREE.CustomBlending && (l.blendSrcColor = r,
                        l.blendDstColor = a,
                        l.blendSrcAlpha = i,
                        l.blendDstAlpha = o)
            }
        }, At = function (e) {
            for (var t = [], r = 0, a = e.length; a > r; r++)
                t[r] = e[r].clone();
            return t
        }, _t = function () {
            return d && t.useDepthTexture ? {
                TEXTURE_DEPTH: !0
            } : d && !t.useDepthTexture ? {
                RGBA_DEPTH: !0
            } : {
                FLOAT_DEPTH: !0
            }
        }, Tt = function (e, t) {
            Et(e, t, !0, !1, !1)
        }, bt = function (e, t) {
            Et(e, t, !1, !0, !1)
        }, Pt = function (e, t) {
            Et(e, t, !1, !1, !0)
        }, Lt = function (e, t) {
            Et(e, t, !0, !0, !0)
        }, Et = function (e, r, a, i, o) {
            for (var n = e.__objects, s = 0, l = n.length; l > s; s++) {
                var h = n[s];
                if (h.materials) {
                    var d = h.properties
                        , u = d[r];
                    if (u) {
                        h.materials = u;
                        for (var c = !0, f = d.forwardMaterials, p = 0, m = u.length; m > p; p++) {
                            var v = u[p]
                                , g = f[p]
                                , S = g.transparent
                                , x = !S
                                , G = !(S || g instanceof XG.PhongMaterial)
                                , M = g.particle && S;
                            v.enabled = S && i || x && a || G && o,
                                v.enabled = v.enabled && (!M || !t.particlesOffscreen),
                                v.enabled = v.enabled && !(G && !o),
                                c = c && !v.enabled
                        }
                        h.enabled = !c
                    }
                }
            }
        }, Ft = function (e) {
            Rt(e, 4)
        }, Rt = function (e, t) {
            for (var r, a = e.__objects, i = 0, o = a.length; o > i; i++)
                if (r = a[i],
                    r.materials)
                    if (r instanceof XG.Particles || 4 === t && !r.castShadow)
                        for (var n = 0, s = r.materials.length; s > n; n++) {
                            var l = r.materials[n];
                            l.enabled = !1
                        }
                    else {
                        var h, d = r.properties, u = d.forwardMaterials;
                        if (0 === t)
                            ;
                        else if (1 === t)
                            ;
                        else if (2 === t)
                            ;
                        else if (3 === t)
                            ;
                        else if (4 === t) {
                            if (void 0 === d.forwardMaterialsTranslucency) {
                                var c = At(u);
                                Ct(c, THREE.AdditiveBlending),
                                    d.forwardMaterialsTranslucency = c
                            }
                            h = d.forwardMaterialsTranslucency,
                                Ut(h)
                        }
                        if (t > 0)
                            for (var n = 0, s = u.length; s > n; n++) {
                                var f = u[n]
                                    , p = h[n];
                                p.additiveFactor = f.additiveFactor
                            }
                        r.enabled = !0,
                            r.materials = h
                    }
        }, Ut = function (e) {
            for (var t = 0, r = e.length; r > t; t++) {
                {
                    var a = e[t];
                    a.uniforms
                }
                if (!a.particle && a.transparent) {
                    if (a.enabled = !0,
                        !a.defines) {
                        var i = _t();
                        i.TRANSLUCENT_PASS = !0,
                            a.defines = i
                    }
                } else
                    a.enabled = !1
            }
        }, Nt = function (e) {
            Vt(e, 0)
        }, It = function (e) {
            Vt(e, 1)
        }, Bt = function (e) {
            Vt(e, 2)
        }, Ot = function (e) {
            Vt(e, 3)
        }, kt = function (e) {
            Vt(e, 4)
        }, Vt = function (e, t) {
            for (var r, a = e.__objects, i = 0, o = a.length; o > i; i++)
                if (r = a[i],
                    r.materials)
                    if (r instanceof XG.Particles && (4 !== t || r.castShadow)) {
                        var n, s = r.properties, l = s.forwardMaterials;
                        if (0 === t)
                            n = l,
                                Ht(n, !1);
                        else if (1 === t) {
                            if (void 0 === s.forwardMaterialsMRT) {
                                var h = At(l);
                                Ct(h, THREE.CustomBlending, THREE.OneFactor, THREE.OneFactor, THREE.ZeroFactor, THREE.OneMinusSrcAlphaFactor),
                                    s.forwardMaterialsMRT = h
                            }
                            n = s.forwardMaterialsMRT,
                                Ht(n, !1)
                        } else if (2 === t) {
                            if (void 0 === s.forwardMaterialsAccumulation) {
                                var d = At(l);
                                Ct(d, THREE.CustomBlending, THREE.OneFactor, THREE.OneFactor, THREE.ZeroFactor, THREE.OneMinusSrcAlphaFactor),
                                    s.forwardMaterialsAccumulation = d
                            }
                            n = s.forwardMaterialsAccumulation,
                                Ht(n, !0)
                        } else if (3 === t) {
                            if (void 0 === s.forwardMaterialsRevealage) {
                                var u = At(l);
                                Ct(u, THREE.CustomBlending, THREE.OneFactor, THREE.OneFactor, THREE.ZeroFactor, THREE.OneMinusSrcAlphaFactor),
                                    s.forwardMaterialsRevealage = u
                            }
                            n = s.forwardMaterialsRevealage,
                                Ht(n, !1)
                        } else if (4 === t) {
                            if (void 0 === s.forwardMaterialsTranslucency) {
                                var c = At(l);
                                Ct(c, THREE.AdditiveBlending),
                                    s.forwardMaterialsTranslucency = c
                            }
                            n = s.forwardMaterialsTranslucency,
                                zt(n)
                        }
                        if (t > 0)
                            for (var f = 0, p = l.length; p > f; f++) {
                                var m = l[f]
                                    , v = n[f];
                                v.time = m.time,
                                    v.additiveFactor = m.additiveFactor
                            }
                        r.enabled = !0,
                            r.materials = n
                    } else
                        for (var f = 0, p = r.materials.length; p > f; f++) {
                            var g = r.materials[f];
                            g.enabled = !1
                        }
        }, Ht = function (e, r) {
            for (var a = 0, i = e.length; i > a; a++) {
                var s = e[a]
                    , l = s.uniforms;
                if (s.particle && s.transparent) {
                    if (s.enabled = !0,
                        !s.defines) {
                        var h = _t();
                        t.particlesOffscreen && (h.OFFSCREEN_PARTICLES = !0),
                            t.fogEnabled && (h.FOG_ENABLED = !0),
                            s.lights && (d || r) && (h.USE_LIGHTS = !0),
                            t.particlesOit && (h.OIT_PARTICLES = !0,
                                d ? h.OIT_MRT_PASS = !0 : r ? h.OIT_ACCUMULATION_PASS = !0 : h.OIT_REVEALAGE_PASS = !0),
                            s.defines = h
                    }
                    s.extensions || (s.extensions = {}),
                        t.particlesOit && d && (s.extensions.WEBGL_draw_buffers = !0),
                        l && (l.tDepth.value = d ? f.renderTarget2.colorTexture[4] : m.renderTarget2,
                            t.fogEnabled && (l.fogColor.value.copy(t.fogColor),
                                l.fogStrength.value = t.fogStrength,
                                l.fogStart.value = t.fogStart),
                            l.viewSize.value.set(o * t.particlesOffscreenScale, n * t.particlesOffscreenScale))
                } else
                    s.enabled = !1
            }
        }, zt = function (e) {
            for (var t = 0, r = e.length; r > t; t++) {
                {
                    var a = e[t];
                    a.uniforms
                }
                if (a.particle && a.transparent) {
                    if (a.enabled = !0,
                        !a.defines) {
                        var i = _t();
                        i.TRANSLUCENT_PASS = !0,
                            a.defines = i
                    }
                } else
                    a.enabled = !1
            }
        }, Wt = function (e, r, a) {
            for (var i = 0, o = e.length; o > i; i++) {
                var n = e[i]
                    , s = n.uniforms
                    , l = r[i].transparent;
                n.enabled = !l,
                    a ? (n.polygonOffset = !0,
                        n.polygonOffsetFactor = 1.5,
                        n.polygonOffsetUnits = 10,
                        s.depthTextureBias.value = t.shadowMapDepthTextureBias) : (s.slopeScale.value = t.shadowMapSlopeScale,
                            s.slopeBias.value = t.shadowMapSlopeBias,
                            s.slopeMax.value = t.shadowMapSlopeMax),
                    n.side = t.shadowMapCullFace === THREE.CullFaceFront ? THREE.BackSide : t.shadowMapCullFace === XG.CullFaceBack ? THREE.FrontSide : XG.DoubleSide
            }
        }, jt = function (e, t) {
            for (var r, a = e.__objects, i = 0, o = a.length; o > i; i++)
                if (r = a[i],
                    r.materials)
                    if (r.castShadow) {
                        var n = r.properties.depthMaterials;
                        r.materials = n,
                            Wt(n, r.properties.forwardMaterials, t)
                    } else
                        for (var s = 0, l = r.materials.length; l > s; s++) {
                            var h = r.materials[s];
                            h.enabled = !1
                        }
        }, qt = function (e, t) {
            e.position.copy(t.matrixWorld.getPosition()),
                t.target && e.lookAt(t.target.matrixWorld.getPosition()),
                e.updateMatrixWorld(),
                e.matrixWorldInverse.getInverse(e.matrixWorld)
        }, Kt = function (e, t) {
            e.near = t.shadowCameraNear,
                e.far = t.shadowCameraFar,
                t instanceof XG.PointLight || t instanceof XG.SphereLight ? e.fov = 90 : t instanceof XG.SpotLight || t instanceof XG.AreaLight ? e.fov = t.shadowCameraFov : (t instanceof XG.DirectionalLight || t instanceof XG.DayLight || t instanceof XG.DayLightCube || t instanceof XG.AreaLight) && (e.left = t.shadowCameraLeft,
                    e.right = t.shadowCameraRight,
                    e.top = t.shadowCameraTop,
                    e.bottom = t.shadowCameraBottom),
                e.updateProjectionMatrix()
        }, Zt = function (e, t, r, a) {
            e.near = t.shadowCameraNear,
                e.far = t.shadowCameraFar;
            var i = t.shadowCascadeNearZ[r]
                , o = t.shadowCascadeFarZ[r]
                , n = t.properties.pointsFrustum[r];
            n[0].setZ(i),
                n[1].setZ(i),
                n[2].setZ(i),
                n[3].setZ(i),
                n[4].setZ(o),
                n[5].setZ(o),
                n[6].setZ(o),
                n[7].setZ(o);
            var s = t.properties.pointsWorld[r];
            Z.set(1 / 0, 1 / 0, 1 / 0),
                Y.set(-1 / 0, -1 / 0, -1 / 0);
            for (var l = Z.data, h = Y.data, d = 0; 8 > d; d++) {
                var u = s[d]
                    , c = u.data;
                u.copy(n[d]),
                    K.unprojectVector(u, a),
                    e.matrixWorldInverse.multiplyVector3(u),
                    c[0] < l[0] && (l[0] = c[0]),
                    c[0] > h[0] && (h[0] = c[0]),
                    c[1] < l[1] && (l[1] = c[1]),
                    c[1] > h[1] && (h[1] = c[1]),
                    c[2] < l[2] && (l[2] = c[2]),
                    c[2] > h[2] && (h[2] = c[2])
            }
            e.left = l[0],
                e.right = h[0],
                e.top = h[1],
                e.bottom = l[1],
                e.updateProjectionMatrix()
        }, Yt = function (e, r, a) {
            var i = t.renderer
                , o = r.projectionMatrix.elements
                , n = o[10];
            o[10] *= 1 + t.shadowMapProjectionBias,
                i.render(e, r, a, !0),
                o[10] = n
        }, Qt = function (e, r) {
            var a = t.renderer;
            a.autoClearDepth = !0,
                a.autoClearStencil = !1,
                a.autoUpdateScene = !1;
            var i = t.shadowMapUseDepthTextures && a.supportsDepthTextures();
            i ? (a.autoClearColor = !1,
                q.colorMask(!1, !1, !1, !1)) : (nt.copy(a.getClearColor()),
                    st = a.getClearAlpha(),
                    a.setClearColor(J, 1)),
                jt(e, i);
            for (var o = e.properties.shadowCasters, n = 0, s = o.length; s > n; n++) {
                var l = o[n];
                if (l instanceof XG.SpotLight || l instanceof XG.AreaLight) {
                    var h = l.properties.shadowMap
                        , d = l.properties.shadowCamera;
                    qt(d, l),
                        Kt(d, l),
                        Yt(e, d, h)
                } else if (l instanceof XG.DirectionalLight || l instanceof XG.DayLight || l instanceof XG.DayLightCube) {
                    for (var u = 0; u < l.properties.cascadeCount; u++)
                        if (!(u > t.shadowMapCascadeUpdateThreshold && vt % t.shadowMapCascadeUpdateModulo !== 0)) {
                            var h = l.properties.shadowMap[u]
                                , d = l.properties.shadowCamera[u];
                            qt(d, l),
                                l.shadowCascade ? Zt(d, l, u, r) : Kt(d, l),
                                Yt(e, d, h)
                        }
                } else if (l instanceof XG.PointLight || l instanceof XG.SphereLight)
                    for (var u = 0; 6 > u; u++) {
                        var h = l.properties.shadowMap[u]
                            , d = l.properties.shadowCamera[u];
                        qt(d, l),
                            Kt(d, l),
                            Yt(e, d, h)
                    }
            }
            i ? (a.autoClearColor = !0,
                q.colorMask(!0, !0, !0, !0)) : a.setClearColor(nt, st)
        }, Jt = function (e, t) {
            if (t.properties.gyro)
                var r = t.properties.nonGyroLight
                    , a = t.properties.nonGyroTarget;
            else
                var r = t
                    , a = t.target;
            e.position.copy(r.matrixWorld.getPosition()),
                t.target && e.lookAt(a.matrixWorld.getPosition()),
                e.updateMatrixWorld(),
                e.matrixWorldInverse.getInverse(e.matrixWorld)
        }, $t = function (e, t) {
            e.near = t.textureCameraNear,
                e.far = t.textureCameraFar,
                t instanceof XG.PointLight || t instanceof XG.SphereLight ? e.fov = 90 : t instanceof XG.SpotLight || t instanceof XG.AreaLight ? e.fov = t.textureCameraFov : (t instanceof XG.DirectionalLight || t instanceof XG.DayLight || t instanceof XG.DayLightCube || t instanceof XG.AreaLight) && (e.left = t.textureCameraLeft,
                    e.right = t.textureCameraRight,
                    e.top = t.textureCameraTop,
                    e.bottom = t.textureCameraBottom),
                e.updateProjectionMatrix()
        }, er = function (e) {
            var r = t.renderer;
            r.autoClearDepth = !1,
                r.autoClearStencil = !1,
                r.autoUpdateScene = !1,
                nt.copy(r.getClearColor()),
                st = r.getClearAlpha(),
                r.setClearColor(Q, 0);
            var a = e.properties.shadowCasters;
            if (t.particlesShadows) {
                kt(e);
                for (var i = 0, o = a.length; o > i; i++) {
                    var n = a[i];
                    if (n.castTransparentShadow && (n instanceof XG.DirectionalLight || n instanceof XG.DayLight || n instanceof XG.DayLightCube || n instanceof XG.SpotLight)) {
                        var s = n.texture
                            , l = n.properties.textureCamera;
                        Jt(l, n),
                            $t(l, n),
                            r.render(e, l, s, !0)
                    }
                }
            }
            Ft(e);
            for (var i = 0, o = a.length; o > i; i++) {
                var n = a[i];
                if (n.castTransparentShadow && (n instanceof XG.DirectionalLight || n instanceof XG.DayLight || n instanceof XG.DayLightCube || n instanceof XG.SpotLight)) {
                    var s = n.texture
                        , l = n.properties.textureCamera;
                    t.particlesShadows && (Jt(l, n),
                        $t(l, n)),
                        r.render(e, l, s, !t.particlesShadows)
                }
            }
            r.setClearColor(nt, st)
        }, tr = function () {
            var e = t.renderer
                , r = e.shadowMapUseDepthTextures;
            e.shadowMapEnabled = t.shadowMapEnabled,
                e.shadowMapAutoUpdate = !1,
                e.shadowMapUseDepthTextures = !0,
                q.depthFunc(q.LEQUAL),
                g.render(),
                e.shadowMapUseDepthTextures = r
        }, rr = function (e, r) {
            W.enabled = !1;
            var a = e.properties.mirrors;
            if (void 0 !== a) {
                var i = a.length;
                if (0 !== i) {
                    var s = t.renderer;
                    s.autoClearDepth = !0,
                        q.depthFunc(q.LEQUAL),
                        Lt(e, "forwardMaterials");
                    var l = s.shadowMapUseDepthTextures;
                    s.shadowMapEnabled = t.shadowMapEnabled,
                        s.shadowMapAutoUpdate = !1,
                        s.shadowMapUseDepthTextures = !0;
                    for (var h = d ? f.renderTarget2.colorTexture[4] : m.renderTarget2, u = 0; i > u; u++) {
                        var c = a[u]
                            , p = c.material.uniforms
                            , v = c.material.defines;
                        p.refractionSampler.value = z,
                            p.refractionDepthSampler.value = h,
                            p.matProjInverse.value = r.projectionMatrixInverse,
                            p.matViewInverse.value = r.matrixWorld,
                            p.viewSize.value.set(o, n),
                            v.USE_MRT = d,
                            c.render(e, r)
                    }
                    W.enabled = !0,
                        s.autoClearDepth = !1,
                        s.shadowMapUseDepthTextures = l
                }
            }
        }, ar = function (e) {
            t.particlesOit ? d ? (It(e),
                S.render()) : (Bt(e),
                    S.render(),
                    Ot(e),
                    x.render()) : (Nt(e),
                        S.render())
        }, ir = function () {
            var e = t.renderer;
            e.autoClearDepth = !0,
                q.depthFunc(q.LEQUAL),
                f.render()
        }, or = function () {
            var e = t.renderer;
            e.autoClearDepth = !0,
                q.depthFunc(q.LEQUAL),
                m.render()
        }, nr = function () {
            var e = t.renderer;
            e.autoClearDepth = !0,
                e.autoUpdateView = !1,
                p.render()
        }, sr = function (e) {
            e.projectionMatrixInverse.getInverse(e.projectionMatrix);
            for (var t = 0, r = V.children.length; r > t; t++) {
                var a = V.children[t];
                a.update(e)
            }
            for (var t = 0, r = k.children.length; r > t; t++) {
                var a = k.children[t];
                a.update(e)
            }
        }, lr = function (e, r) {
            var a = t.renderer;
            if (a.autoUpdateView = !0,
                t.shadowMapEnabled && t.shadowMapAutoUpdate && Qt(e, r),
                t.transparentShadows && t.shadowMapAutoUpdate && er(e, r),
                t.ssaoEnabled) {
                var i = r.far + r.near
                    , o = r.far - r.near
                    , n = 2 * r.near;
                E.uniforms.cameraCoef.value.set(i, o, n),
                    U.uniforms.cameraCoef.value.set(i, o, n),
                    N.uniforms.cameraCoef.value.set(i, o, n),
                    M.render(),
                    y.render()
            }
            a.autoClearDepth = !1,
                a.autoUpdateScene = !0,
                a.autoUpdateObjects = !0,
                sr(r),
                q.depthFunc(q.GEQUAL),
                v.render()
        }, hr = function () {
            l && t.dofEnabled ? (L.enabled = !0,
                F.enabled = !0,
                t.dofFancy ? (F.renderToScreen = !1,
                    P.renderToScreen = !1,
                    L.renderToScreen = !1,
                    R.renderToScreen = !0) : (P.renderToScreen = !1,
                        L.renderToScreen = !1,
                        F.renderToScreen = !0,
                        R.renderToScreen = !1)) : l && !t.dofEnabled ? (L.enabled = !0,
                            F.enabled = !1,
                            F.renderToScreen = !1,
                            P.renderToScreen = !1,
                            L.renderToScreen = !1,
                            R.renderToScreen = !0) : !l && t.dofEnabled ? (L.enabled = !1,
                                F.enabled = !0,
                                R.renderToScreen = !1,
                                t.dofFancy ? (F.renderToScreen = !1,
                                    P.renderToScreen = !0,
                                    L.renderToScreen = !1) : (P.renderToScreen = !1,
                                        L.renderToScreen = !1,
                                        F.renderToScreen = !0)) : (L.enabled = !1,
                                            F.enabled = !1,
                                            P.renderToScreen = !0,
                                            L.renderToScreen = !1,
                                            F.renderToScreen = !1,
                                            R.renderToScreen = !1)
        }, dr = function () {
            var e = P.material
                , t = e.defines;
            switch (t.TONEMAP_SIMPLE = !1,
            t.TONEMAP_LINEAR = !1,
            t.TONEMAP_REINHARD = !1,
            t.TONEMAP_FILMIC = !1,
            t.TONEMAP_FILMIC_2015 = !1,
            t.TONEMAP_UNCHARTED = !1,
            t.TONEMAP_REINHARD_LUMA = !1,
            t.TONEMAP_REINHARD_WHITE = !1,
            t.TONEMAP_PHOTOGRAPHIC = !1,
            s) {
                case XG.SimpleOperator:
                    t.TONEMAP_SIMPLE = !0;
                    break;
                case XG.LinearOperator:
                    t.TONEMAP_LINEAR = !0;
                    break;
                case XG.ReinhardOperator:
                    t.TONEMAP_REINHARD = !0;
                    break;
                case XG.FilmicOperator:
                    t.TONEMAP_FILMIC = !0;
                    break;
                case XG.Filmic2015Operator:
                    t.TONEMAP_FILMIC_2015 = !0;
                    break;
                case XG.UnchartedOperator:
                    t.TONEMAP_UNCHARTED = !0;
                    break;
                case XG.LumaReinhardOperator:
                    t.TONEMAP_REINHARD_LUMA = !0;
                    break;
                case XG.WhitePreservingReinhardOperator:
                    t.TONEMAP_REINHARD_WHITE = !0;
                    break;
                case XG.PhotographicOperator:
                    t.TONEMAP_PHOTOGRAPHIC = !0
            }
            t.TONEMAPPING = !0,
                e.needsUpdate = !0,
                O.material.needsUpdate = !0
        }, ur = function () {
            var e = P.material
                , t = e.defines;
            t.DITHERING_ENABLED = h,
                e.needsUpdate = !0
        }, cr = function (e) {
            var t = {
                hasFloatsNearest: e.supportsFloatTextures(),
                hasFloatsLinear: e.supportsFloatTexturesLinear(),
                hasHalfFloatsNearest: e.supportsHalfFloatTextures(),
                hasHalfFloatsLinear: e.supportsHalfFloatTexturesLinear(),
                hasRGBFloatRenderTarget: e.supportsRGBFloatRenderTarget(),
                hasRGBHalfFloatRenderTarget: e.supportsRGBHalfFloatRenderTarget(),
                hasRGBUbyteRenderTarget: e.supportsRGBUnsignedByteRenderTarget()
            };
            return t
        }, fr = function () {
            var e, r = {
                minFilter: XG.NearestFilter,
                magFilter: XG.LinearFilter,
                stencilBuffer: !1,
                format: XG.RGBAFormat,
                type: XG.FloatType
            }, a = {
                minFilter: XG.NearestFilter,
                magFilter: XG.NearestFilter,
                stencilBuffer: !1,
                format: XG.RGBAFormat,
                type: XG.FloatType
            }, i = {
                minFilter: XG.NearestFilter,
                magFilter: XG.LinearFilter,
                stencilBuffer: !1,
                format: XG.RGBAFormat,
                type: XG.HalfFloatType
            }, l = {
                minFilter: XG.NearestFilter,
                magFilter: XG.NearestFilter,
                stencilBuffer: !1,
                format: XG.RGBAFormat,
                type: XG.HalfFloatType
            }, u = {
                minFilter: XG.LinearFilter,
                magFilter: XG.LinearFilter,
                stencilBuffer: !1,
                format: XG.RGBFormat,
                type: XG.UnsignedByteType
            }, c = cr(t.renderer);
            if (c.hasHalfFloatsLinear ? e = i : c.hasHalfFloatsNearest ? e = l : c.hasFloatsLinear ? e = r : c.hasFloatsNearest ? e = a : console.error("XG.DeferredRenderer: missing float or half float render targets support"),
                c.hasRGBUbyteRenderTarget || (u.format = XG.RGBAFormat),
                d) {
                var k = t.useDepthTexture ? 4 : 5
                    , V = {
                        minFilter: XG.NearestFilter,
                        magFilter: XG.NearestFilter,
                        type: XG.UnsignedByteType,
                        format: XG.RGBAFormat,
                        stencilBuffer: !1
                    }
                    , H = new XG.RenderTargetArray(o, n, k, t.useDepthTexture, V);
                H.generateMipmaps = !1,
                    D = new XG.RenderPass,
                    D.clear = !0,
                    D.clearColor = J,
                    D.clearAlpha = 1,
                    f = new XG.EffectComposer(t.renderer, H),
                    f.addPass(D);
                var j = f.renderTarget2
                    , q = j.colorTexture[3]
                    , K = t.useDepthTexture ? j.depthTexture : j.colorTexture[4]
            } else {
                var Z = new XG.RenderTarget(o, n, a);
                Z.generateMipmaps = !1;
                var Y = new XG.RenderTarget(o, n, a);
                Y.generateMipmaps = !1,
                    C = new XG.RenderPass,
                    C.clear = !0,
                    C.clearColor = J,
                    C.clearAlpha = 1,
                    m = new XG.EffectComposer(t.renderer, Y),
                    m.addPass(C),
                    X = new XG.RenderPass,
                    X.clear = !0,
                    p = new XG.EffectComposer(t.renderer, Z),
                    p.addPass(X),
                    p.renderTarget2.shareDepthFrom = m.renderTarget2
            }
            var $ = Math.floor(o * t.ssaoScale)
                , et = Math.floor(n * t.ssaoScale)
                , tt = new XG.RenderTarget($, et, u)
                , rt = new XG.RenderTarget(o, n, u);
            tt.generateMipmaps = !1,
                rt.generateMipmaps = !1,
                tt.depthBuffer = !1,
                tt.stencilBuffer = !1,
                rt.depthBuffer = !1,
                rt.stencilBuffer = !1,
                E = new XG.ShaderPass(XG.SSAOShader),
                E.clear = !1,
                E.uniforms.size.value.set($, et),
                E.uniforms.aoClamp.value = 1.5,
                U = new XG.ShaderPass(XG.SSAOBilateralHorizontalBlurShader),
                N = new XG.ShaderPass(XG.SSAOBilateralVerticalBlurShader),
                U.uniforms.h.value = 4 / o,
                N.uniforms.v.value = 2 / n,
                E.material.blending = THREE.NoBlending,
                E.material.depthTest = !1,
                E.material.depthWrite = !1,
                U.material.blending = THREE.NoBlending,
                U.material.depthTest = !1,
                U.material.depthWrite = !1,
                N.material.blending = THREE.NoBlending,
                N.material.depthTest = !1,
                N.material.depthWrite = !1,
                d ? (E.uniforms.tDepth.value = K,
                    U.uniforms.tDepth.value = K,
                    N.uniforms.tDepth.value = K,
                    U.uniforms.tNormal.value = q,
                    N.uniforms.tNormal.value = q) : (E.uniforms.tDepth.value = m.renderTarget2,
                        U.uniforms.tDepth.value = m.renderTarget2,
                        N.uniforms.tDepth.value = m.renderTarget2);
            var at = _t();
            E.material.defines = at,
                U.material.defines = at,
                N.material.defines = at,
                M = new XG.EffectComposer(t.renderer, tt),
                M.addPass(E),
                U.textureID = "dummy",
                U.uniforms.tDiffuse.value = M.renderTarget1,
                y = new XG.EffectComposer(t.renderer, rt),
                y.addPass(U),
                y.addPass(N);
            var ot = new XG.RenderTarget(o, n, e)
                , nt = new XG.RenderTarget(o, n, u);
            ot.generateMipmaps = !1,
                nt.generateMipmaps = !1,
                nt.depthBuffer = !1,
                nt.stencilBuffer = !1,
                A = new XG.RenderPass,
                A.clear = !0,
                _ = new XG.RenderPass,
                _.clear = !1,
                z = new XG.RenderTarget(o, n, u),
                W = new XG.SavePass(z),
                W.material.depthTest = !1,
                W.enabled = !1,
                v = new XG.EffectComposer(t.renderer, ot),
                v.addPass(A),
                v.addPass(_),
                v.addPass(W),
                v.renderTarget2.shareDepthFrom = d ? f.renderTarget2 : m.renderTarget2,
                T = new XG.RenderPass,
                T.clear = !1,
                g = new XG.EffectComposer(t.renderer, ot),
                g.addPass(T),
                g.renderTarget1 = v.renderTarget1,
                g.renderTarget2 = v.renderTarget2,
                g.renderTarget2.shareDepthFrom = d ? f.renderTarget2 : m.renderTarget2,
                b = new XG.RenderPass,
                b.clear = !0,
                b.clearColor = Q,
                b.clearAlpha = 1;
            var st = Math.floor(o * t.particlesOffscreenScale)
                , ht = Math.floor(n * t.particlesOffscreenScale);
            if (t.particlesOit)
                if (d) {
                    var dt = new XG.RenderTargetArray(st, ht, 2, !1, e);
                    dt.generateMipmaps = !1,
                        S = new XG.EffectComposer(t.renderer, dt),
                        S.addPass(b)
                } else {
                    var ut = new XG.RenderTarget(st, ht, e)
                        , ct = new XG.RenderTarget(st, ht, e);
                    ut.generateMipmaps = !1,
                        ct.generateMipmaps = !1,
                        S = new XG.EffectComposer(t.renderer, ut),
                        S.addPass(b),
                        x = new XG.EffectComposer(t.renderer, ct),
                        x.addPass(b)
                }
            else {
                var ft = new XG.RenderTarget(st, ht, e);
                ft.generateMipmaps = !1,
                    S = new XG.EffectComposer(t.renderer, ft),
                    S.addPass(b)
            }
            var pt = Math.floor(o * t.bloomScale)
                , mt = Math.floor(n * t.bloomScale)
                , vt = new XG.RenderTarget(pt, mt, u);
            vt.generateMipmaps = !1,
                vt.depthBuffer = !1,
                vt.stencilBuffer = !1,
                I = new XG.ShaderPass(XG.BloomHorizontalBlurShader),
                B = new XG.ShaderPass(XG.BloomVerticalBlurShader),
                O = new XG.ShaderPass(XG.BloomFilterShader),
                O.uniforms.tSource.value = v.renderTarget2,
                O.uniforms.threshold.value = t.bloomThreshold,
                O.uniforms.brightness.value = t.brightness,
                O.uniforms.whitePoint.value = t.whitePoint,
                I.uniforms.h.value = 1 / pt,
                B.uniforms.v.value = 1 / mt,
                I.material.blending = THREE.NoBlending,
                I.material.depthTest = !1,
                I.material.depthWrite = !1,
                B.material.blending = THREE.NoBlending,
                B.material.depthTest = !1,
                B.material.depthWrite = !1,
                O.material.blending = THREE.NoBlending,
                O.material.depthTest = !1,
                O.material.depthWrite = !1,
                w = new XG.EffectComposer(t.renderer, vt),
                w.addPass(O),
                w.addPass(I),
                w.addPass(B),
                P = new XG.ShaderPass(it),
                P.uniforms.brightness.value = t.brightness,
                P.uniforms.whitePoint.value = t.whitePoint,
                P.uniforms.samplerLight.value = v.renderTarget2,
                P.uniforms.samplerBloom.value = w.renderTarget1,
                P.uniforms.bloomStrength.value = t.bloomStrength,
                t.particlesOit ? d ? (P.uniforms.samplerParticles.value = S.renderTarget2.colorTexture[0],
                    P.uniforms.samplerParticlesRevealage.value = S.renderTarget2.colorTexture[1]) : (P.uniforms.samplerParticles.value = S.renderTarget2,
                        P.uniforms.samplerParticlesRevealage.value = x.renderTarget2) : P.uniforms.samplerParticles.value = S.renderTarget2;
            var gt = _t();
            switch (t.fogEnabled && (gt.FOG_ENABLED = !0,
                P.uniforms.samplerDepth.value = d ? K : m.renderTarget2,
                lt.push({
                    material: P.material,
                    depth: "samplerDepth"
                })),
            h && (gt.DITHERING_ENABLED = !0),
            P.material.blending = THREE.NoBlending,
            P.material.depthTest = !1,
            P.material.depthWrite = !1,
            P.clear = !0,
            s) {
                case XG.SimpleOperator:
                    gt.TONEMAP_SIMPLE = !0;
                    break;
                case XG.LinearOperator:
                    gt.TONEMAP_LINEAR = !0;
                    break;
                case XG.ReinhardOperator:
                    gt.TONEMAP_REINHARD = !0;
                    break;
                case XG.FilmicOperator:
                    gt.TONEMAP_FILMIC = !0;
                    break;
                case XG.Filmic2015Operator:
                    gt.TONEMAP_FILMIC_2015 = !0;
                    break;
                case XG.UnchartedOperator:
                    gt.TONEMAP_UNCHARTED = !0;
                    break;
                case XG.LumaReinhardOperator:
                    gt.TONEMAP_REINHARD_LUMA = !0;
                    break;
                case XG.WhitePreservingReinhardOperator:
                    gt.TONEMAP_REINHARD_WHITE = !0;
                    break;
                case XG.PhotographicOperator:
                    gt.TONEMAP_PHOTOGRAPHIC = !0
            }
            if (gt.TONEMAPPING = !0,
                gt.BLOOM_ENABLED = t.bloomEnabled,
                gt.OFFSCREEN_PARTICLES = t.particlesOffscreen,
                gt.PARTICLE_OIT = t.particlesOit,
                gt.USE_MRT = d,
                gt.FANCY_DOF = t.dofFancy && t.dofEnabled,
                P.material.defines = gt,
                O.material.defines = gt,
                L = new XG.ShaderPass(XG.FXAAShader),
                L.material.blending = THREE.NoBlending,
                L.material.depthTest = !1,
                L.material.depthWrite = !1,
                L.uniforms.resolution.value.set(1 / o, 1 / n),
                t.dofFancy) {
                var St = .75;
                F = new XG.FancyDepthOfFieldPass(o, n, St, c)
            } else
                F = new XG.DepthOfFieldPass(1024, 512);
            F.defines = _t(),
                t.dofDebug && (F.defines.DOF_DEBUG = 1),
                t.dofPhysical && (F.defines.DOF_PHYSICAL = 1),
                F.depthInput = d ? K : m.renderTarget2,
                F.colorInput = v.renderTarget2,
                F.autoFocus = t.dofAutofocus,
                F.autoFocusPoint = t.dofAutofocusPoint,
                F.focusDistance = t.dofFocusDistance,
                F.focusRampStart = t.dofFocusWidth,
                F.focusRampEnd = t.dofFocusWidth + t.dofFocusRampWidth,
                F.maxBlur = t.dofMaxBlur,
                t.dofFancy && t.dofPhysical && (F.lensFstop = t.dofLensFstop,
                    F.lensFocalLength = t.dofLensFocalLength,
                    F.lensBlurScale = t.dofLensBlurScale,
                    t.fogEnabled && (F.defines.FOG_ENABLED = !0)),
                R = new XG.ShaderPass(XG.CopyShader),
                R.renderToScreen = !0,
                t.dofFancy ? (P.uniforms.samplerBlur.value = F.renderTargetBlurPass2,
                    P.uniforms.samplerBlurAmount.value = F.renderTargetBlurAmount,
                    G = new XG.EffectComposer(t.renderer, nt),
                    G.addPass(F),
                    G.addPass(P),
                    G.addPass(L),
                    G.addPass(R)) : (G = new XG.EffectComposer(t.renderer, nt),
                        G.addPass(P),
                        G.addPass(L),
                        G.addPass(F),
                        G.addPass(R)),
                hr()
        };
    this.setAntialias = function (e) {
        l = e,
            hr()
    }
        ,
        this.getAntialias = function () {
            return l
        }
        ,
        this.setDOF = function (e) {
            this.dofEnabled = e,
                hr();
            var r = P.material
                , a = r.defines;
            a.FANCY_DOF = t.dofFancy && t.dofEnabled,
                r.needsUpdate = !0
        }
        ,
        this.setTonemapping = function (e) {
            s = e,
                j && dr()
        }
        ,
        this.setDither = function (e) {
            h = e,
                j && ur()
        }
        ,
        this.addEffect = function (e, r) {
            if (e.material && e.uniforms && (e.properties = {},
                r && (r.normalDepthUniform || r.colorUniform || r.depthUniform))) {
                var a = {
                    material: e.material,
                    normalDepth: r.normalDepthUniform,
                    color: r.colorUniform,
                    depth: r.depthUniform
                };
                lt.push(a),
                    e.properties.normalDepthUniform = r.normalDepthUniform,
                    e.properties.colorUniform = r.colorUniform,
                    e.properties.depthUniform = r.depthUniform,
                    (r.normalDepthUniform || r.depthUniform) && (e.material.defines = _t())
            }
            if (G) {
                var i = t.dofFancy ? -2 : -3;
                G.insertPass(e, i)
            } else
                ot.push(e)
        }
        ,
        this.setScale = function (e) {
            if (i = e,
                this.renderer.setScale(i),
                o = Math.floor(i * r),
                n = Math.floor(i * a),
                o = Math.floor(o * c),
                n = Math.floor(n * c),
                j) {
                var s = Math.floor(o * t.ssaoScale)
                    , l = Math.floor(n * t.ssaoScale)
                    , h = Math.floor(o * t.bloomScale)
                    , u = Math.floor(n * t.bloomScale)
                    , g = Math.floor(o * t.particlesOffscreenScale)
                    , D = Math.floor(n * t.particlesOffscreenScale);
                v.setSize(o, n),
                    G.setSize(o, n),
                    S.setSize(g, D),
                    x && x.setSize(g, D),
                    M.setSize(s, l),
                    y.setSize(o, n),
                    w.setSize(h, u),
                    d ? f.setSize(o, n) : (m.setSize(o, n),
                        p.setSize(o, n));
                for (var X = 0, C = lt.length; C > X; X++) {
                    var A = lt[X]
                        , _ = A.material
                        , T = _.uniforms;
                    T.viewSize && T.viewSize.value.set(o, n),
                        T.screenWidth && (T.screenWidth.value = o)
                }
                for (var X = 0, C = ht.length; C > X; X++) {
                    var b = ht[X];
                    b.resize(o, n)
                }
                L.uniforms.resolution.value.set(1 / o, 1 / n),
                    F.resize(o, n),
                    E.uniforms.size.value.set(s, l),
                    U.uniforms.h.value = 4 / o,
                    N.uniforms.v.value = 2 / n,
                    I.uniforms.h.value = 1 / h,
                    B.uniforms.v.value = 1 / u
            }
        }
        ,
        this.setSize = function (e, t) {
            r = e,
                a = t,
                this.renderer.setSize(r, a),
                this.setScale(i)
        }
        ,
        this.getCombinedTarget = function () {
            return f.renderTarget2
        }
        ,
        this.getColorTarget = function () {
            return p.renderTarget2
        }
        ,
        this.getNormalDepthTarget = function () {
            return m.renderTarget2
        }
        ,
        this.getSSAOTarget = function () {
            return y.renderTarget2
        }
        ,
        this.getUseMultipleRenderTargets = function () {
            return d
        }
        ,
        this.prepareForwardPass = function (e) {
            e.properties.deferredInitialized && Lt(e, "forwardMaterials")
        }
        ,
        this.renderCube = function (e, t, r) {
            e.properties.deferredInitialized && Tt(e, "forwardMaterials"),
                this.renderer.autoClear = !0,
                this.renderer.renderCube(e, t, r),
                this.renderer.autoClear = !1
        }
        ,
        this.render = function (e, r) {
            if (!j) {
                fr();
                for (var a = t.dofFancy ? -2 : -3, i = 0, o = ot.length; o > i; i++) {
                    var n = ot[i]
                        , s = n.properties;
                    if (s) {
                        var l, h, u, c = s.normalDepthUniform, v = s.colorUniform, g = s.depthUniform;
                        if (d) {
                            var S = f.renderTarget2;
                            u = t.useDepthTexture ? S.depthTexture : S.colorTexture[4],
                                h = S.colorTexture[0]
                        } else
                            l = m.renderTarget2,
                                h = p.renderTarget2,
                                u = m.renderTarget2;
                        c && (n.uniforms[c].value = l),
                            v && (n.uniforms[v].value = h),
                            g && (n.uniforms[g].value = u)
                    }
                    G.insertPass(n, a)
                }
                j = !0
            }
            var x = t.renderer
                , M = e.properties;
            if (M.deferredInitialized || (M.lightSceneGeometry = new XG.Scene,
                M.lightSceneFullscreen = new XG.Scene,
                M.shadowCasters = [],
                M.deferredInitialized = !0),
                V = M.lightSceneGeometry,
                k = M.lightSceneFullscreen,
                H = e,
                d ? (D.camera = r,
                    D.scene = e) : (X.camera = r,
                        X.scene = e,
                        C.camera = r,
                        C.scene = e),
                _.camera = r,
                _.scene = V,
                A.camera = XG.EffectComposer.camera,
                A.scene = k,
                T.camera = r,
                T.scene = e,
                b.camera = r,
                b.scene = e,
                x.autoUpdateObjects = !1,
                x.initWebGLObjects(e),
                x.initWebGLObjects(XG.EffectComposer.scene),
                Xt(e),
                x.autoUpdateScene = !1,
                e.updateMatrixWorld(),
                A.clear = !0,
                d ? (D.clear = !0,
                    Tt(e, "combinedMaterials"),
                    ir(e, r),
                    lr(e, r),
                    D.clear = !1) : (X.clear = !0,
                        C.clear = !0,
                        Tt(e, "normalDepthMaterials"),
                        or(e, r),
                        Tt(e, "colorMaterials"),
                        nr(e, r),
                        lr(e, r),
                        X.clear = !1,
                        C.clear = !1),
                A.clear = !1,
                rr(e, r),
                x.autoUpdateScene = !1,
                x.autoUpdateObjects = !1,
                Pt(e, "forwardMaterials"),
                tr(e, r),
                bt(e, "forwardMaterials"),
                tr(e, r),
                t.particlesOffscreen && ar(e, r),
                t.bloomEnabled && (O.uniforms.threshold.value = t.bloomThreshold,
                    O.uniforms.brightness.value = t.brightness,
                    O.uniforms.whitePoint.value = t.whitePoint,
                    w.render()),
                x.autoUpdateObjects = !0,
                x.autoUpdateScene = !0,
                x.autoClearDepth = !0,
                q.depthFunc(q.LEQUAL),
                t.bloomEnabled) {
                var y = P.uniforms;
                y.bloomStrength.value = t.bloomStrength,
                    y.brightness.value = t.brightness,
                    y.whitePoint.value = t.whitePoint
            }
            if (t.dofEnabled && (F.cameraNear = r.near,
                F.cameraFar = r.far,
                F.autoFocus = t.dofAutofocus,
                F.autoFocusPoint = t.dofAutofocusPoint,
                F.focusDistance = t.dofFocusDistance,
                F.focusRampStart = t.dofFocusWidth,
                F.focusRampEnd = t.dofFocusWidth + t.dofFocusRampWidth,
                F.maxBlur = t.dofMaxBlur,
                t.dofFancy && t.dofPhysical && (F.lensFstop = t.dofLensFstop,
                    F.lensFocalLength = t.dofLensFocalLength,
                    F.lensBlurScale = t.dofLensBlurScale,
                    F.lensMaxCoc = t.dofLensMaxCoc,
                    F.lensApertureSides = t.dofLensApertureSides)),
                t.fogEnabled) {
                var L = P.uniforms;
                if (L.fogColor.value.copy(t.fogColor),
                    L.fogStrength.value = t.fogStrength,
                    L.fogStart.value = t.fogStart,
                    L.cameraNearFar.value.set(r.near, r.far),
                    t.dofFancy && t.dofPhysical) {
                    var E = F.blurAmountUniforms;
                    E.fogColor.value.copy(t.fogColor),
                        E.fogStrength.value = t.fogStrength,
                        E.fogStart.value = t.fogStart
                }
            }
            P.uniforms.brightness.value = t.brightness,
                P.uniforms.whitePoint.value = t.whitePoint,
                G.render(.1),
                vt += 1
        }
}

export {};