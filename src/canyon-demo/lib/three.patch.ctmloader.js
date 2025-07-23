/* eslint-disable */
import * as THREE from "three"
import { XG } from "./XG.mod";
console.log("XG.patch")
export { };
// Class coming from original XG to replace in THREE
XG.Loader.prototype.createMaterial = function (matDef, basepath, r="dummy") {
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
        var f, p = n(basepath, texFile), m = s(p, texRepeat, texOffset, texWrap, texAnisotropy);
        // if (void 0 === d.textureMap[m]) {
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
        // d.textureMap[m] = tex;
        // }
        texObj[texMapType] = tex;
        // return texObj[texMapType] = d.textureMap[m],f
        return tex;
    }
    function h(e) {
        return (255 * e[0] << 16) + (255 * e[1] << 8) + 255 * e[2]
    }
    var d = this;
    var matType = "MeshPhongMaterial";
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
        "phong" === f ? matType = "MeshPhongMaterial" : "basic" === f && (matType = "EmissiveMaterial")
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
    matDef.mapDiffuse && basepath && (p = prefillTex(matTexsObj, "map", matDef.mapDiffuse, matDef.mapDiffuseRepeat, matDef.mapDiffuseOffset, matDef.mapDiffuseWrap, matDef.mapDiffuseAnisotropy),
        p && texToLoadArr.push([p, matDef.mapDiffuse])),
        matDef.mapLight && basepath && (p = prefillTex(matTexsObj, "lightMap", matDef.mapLight, matDef.mapLightRepeat, matDef.mapLightOffset, matDef.mapLightWrap, matDef.mapLightAnisotropy),
            p && texToLoadArr.push([p, matDef.mapLight])),
        matDef.mapBump && basepath && (p = prefillTex(matTexsObj, "bumpMap", matDef.mapBump, matDef.mapBumpRepeat, matDef.mapBumpOffset, matDef.mapBumpWrap, matDef.mapBumpAnisotropy),
            p && texToLoadArr.push([p, matDef.mapBump])),
        matDef.mapNormal && basepath && (p = prefillTex(matTexsObj, "normalMap", matDef.mapNormal, matDef.mapNormalRepeat, matDef.mapNormalOffset, matDef.mapNormalWrap, matDef.mapNormalAnisotropy),
            p && texToLoadArr.push([p, matDef.mapNormal])),
        matDef.mapSpecular && basepath && (p = prefillTex(matTexsObj, "specularMap", matDef.mapSpecular, matDef.mapSpecularRepeat, matDef.mapSpecularOffset, matDef.mapSpecularWrap, matDef.mapSpecularAnisotropy),
            p && texToLoadArr.push([p, matDef.mapSpecular])),
        matDef.mapGloss && basepath && (p = prefillTex(matTexsObj, "glossMap", matDef.mapGloss, matDef.mapGlossRepeat, matDef.mapGlossOffset, matDef.mapGlossWrap, matDef.mapGlossAnisotropy),
            p && texToLoadArr.push([p, matDef.mapGloss])),
        matDef.mapNormalGloss && basepath && (p = prefillTex(matTexsObj, "normalGlossMap", matDef.mapNormalGloss, matDef.mapNormalGlossRepeat, matDef.mapNormalGlossOffset, matDef.mapNormalGlossWrap, matDef.mapNormalGlossAnisotropy),
            p && texToLoadArr.push([p, matDef.mapNormalGloss])),
        matDef.mapBumpScale && (matTexsObj.bumpScale = matDef.mapBumpScale),
        matDef.mapNormalScale && (matTexsObj.normalScale = new XG.Vector2(matDef.mapNormalScale[0], matDef.mapNormalScale[1]));

    var material = new XG[matType](matTexsObj);
    material.name = matDef.DbgName? matDef.DbgName: material.name;
    material.properties = {
        texturesToLoad: texToLoadArr
    };
    // material.shadowSide = THREE.CullFaceNone;
    return material;
}

XG.CTMLoader.prototype.loadParts= function (url, finalCallback, r) { 
    const that = this;
    var basePath = void 0 !== r && r.basePath ? r.basePath : THREE.LoaderUtils.extractUrlBase( url );
    var o = void 0 !== r && void 0 !== r.useCrunchWorker ? r.useCrunchWorker : false;
    var n = void 0 !== r ? r.callbackGeometriesLoaded : null;
    var progressCb = void 0 !== r ? r.callbackProgress : null;
    const onTexLoaded = function (e, texOffsetArr, materials, checkDoneCb) {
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
                checkDoneCb();
            };
            XG.ImageUtils.loadMultipleCRNTexturesFromPack(c, e, G)
        } else
            checkDoneCb();
    };
    const loadTex = function (texUrl, t, mats, checkDoneCb, progressCb) {
        var o = new XMLHttpRequest;
        o.onreadystatechange = () => {
            if (4 === o.readyState && (200 === o.status || 0 === o.status)) {
                var texData = o.response;
                onTexLoaded(texData, t, mats, checkDoneCb)
            }
        };
        if (progressCb) o.onprogress = (t) => {
            var r = {
                url: texUrl,
                loaded: t.loaded,
                total: t.total
            };
            progressCb(r)
        };
        o.open("GET", texUrl, !0);
        o.responseType = "arraybuffer";
        o.send(null);
    };
    const onCTMloaded = function (ctmObj) {
        var arr = [], c = false, done = false, p = 0, m = 0;
        var v = ctmObj.textures && ctmObj.textureOffsets;
        var materials = ctmObj.materials.map(mat => that.createMaterial(mat, basePath, v));

        function r() {
            c && done && finalCallback(arr, materials)
        }
        function cb(t) {
            p += 1,
                arr.push(t),
                p === ctmObj.offsets.length && (c = !0,
                    n && n(arr, materials),
                    r())
        }
        function checkDoneCb() {
            m += 1,
                m === ctmObj.textures.length && (done = true, r())
        }

        var url = basePath + ctmObj.data;
        var x = {
            offsets: ctmObj.offsets,
            callbackProgress: progressCb
        };
        if (that.load(url, cb, x), v)
            for (var texId = 0; texId < ctmObj.textures.length; texId++) {
                var texUrl = basePath + ctmObj.textures[texId];
                var y = ctmObj.textureOffsets[texId];
                loadTex(texUrl, y, materials, checkDoneCb, progressCb)
            }
        else
            done = true;
    };
    const u = new XMLHttpRequest;
    u.onreadystatechange = function () {
        if (4 === u.readyState && (200 === u.status || 0 === u.status)) {
            var e = JSON.parse(u.responseText);
            onCTMloaded(e)
        }
    }
        ,
        u.open("GET", url, !0),
        u.overrideMimeType && u.overrideMimeType("text/plain; charset=x-user-defined"),
        u.setRequestHeader("Content-Type", "text/plain"),
        u.send(null)
}