/* eslint-disable */
import {XG} from "./XG.mod";
console.log("XG.split.matex");
export {};

XG.Material = function() {
    this.id = XG.MaterialIdCount++,
    this.name = "",
    this.side = XG.FrontSide,
    this.opacity = 1,
    this.transparent = !1,
    this.blending = XG.NormalBlending,
    this.blendSrcColor = XG.SrcAlphaFactor,
    this.blendDstColor = XG.OneMinusSrcAlphaFactor,
    this.blendSrcAlpha = XG.OneFactor,
    this.blendDstAlpha = XG.OneMinusSrcAlphaFactor,
    this.blendEquation = XG.AddEquation,
    this.depthTest = !0,
    this.depthWrite = !0,
    this.polygonOffset = !1,
    this.polygonOffsetFactor = 0,
    this.polygonOffsetUnits = 0,
    this.alphaTest = 0,
    this.particle = !1,
    this.particleSize = 1,
    this.visible = !0,
    this.enabled = !0,
    this.needsUpdate = !0
},
XG.Material.prototype.setValues = function(e) {
    if (void 0 !== e)
        for (var t in e) {
            var r = e[t];
            if (void 0 !== r) {
                if (t in this) {
                    var a = this[t];
                    a instanceof XG.Color && r instanceof XG.Color ? a.copy(r) : a instanceof XG.Color ? a.set(r) : a instanceof XG.Vector2 && r instanceof XG.Vector2 ? a.copy(r) : a instanceof XG.Vector3 && r instanceof XG.Vector3 ? a.copy(r) : this[t] = r
                }
            } else
                console.warn("XG.Material: '" + t + "' parameter is undefined.")
        }
},
XG.Material.prototype.clone = function(e) {
    return void 0 === e && (e = new XG.Material),
    e.name = this.name,
    e.side = this.side,
    e.opacity = this.opacity,
    e.transparent = this.transparent,
    e.blending = this.blending,
    e.blendSrcColor = this.blendSrcColor,
    e.blendDstColor = this.blendDstColor,
    e.blendSrcAlpha = this.blendSrcAlpha,
    e.blendDstAlpha = this.blendDstAlpha,
    e.blendEquation = this.blendEquation,
    e.depthTest = this.depthTest,
    e.depthWrite = this.depthWrite,
    e.polygonOffset = this.polygonOffset,
    e.polygonOffsetFactor = this.polygonOffsetFactor,
    e.polygonOffsetUnits = this.polygonOffsetUnits,
    e.alphaTest = this.alphaTest,
    e.particle = this.particle,
    e.visible = this.visible,
    e
},
XG.MaterialIdCount = 0,
XG.EmissiveMaterial = function(e) {
    XG.Material.call(this),
    this.color = new XG.Color(16777215),
    this.intensity = 1,
    this.map = null,
    this.lightMap = null,
    this.fog = !0,
    this.vertexColors = !1,
    this.skinning = !1,
    this.morphTargets = !1,
    this.particleSize = 1,
    this.particleSizeAttenuation = !0,
    this.setValues(e)
},
XG.EmissiveMaterial.prototype = Object.create(XG.Material.prototype),
XG.EmissiveMaterial.prototype.clone = function() {
    var e = new XG.EmissiveMaterial;
    return XG.Material.prototype.clone.call(this, e),
    e.color.copy(this.color),
    e.intensity = this.intensity,
    e.map = this.map,
    e.lightMap = this.lightMap,
    e.fog = this.fog,
    e.vertexColors = this.vertexColors,
    e.skinning = this.skinning,
    e.morphTargets = this.morphTargets,
    e.particleSize = this.particleSize,
    e.particleSizeAttenuation = this.particleSizeAttenuation,
    e
},
XG.PhongMaterial = function(e) {
    XG.Material.call(this),
    this.color = new XG.Color(16777215),
    this.specular = new XG.Color(1118481),
    this.shininess = 30,
    this.metal = !1,
    this.parallax = !1,
    this.parallaxScale = 1,
    this.parallaxRefineSteps = 3,
    this.wrapAround = !1,
    this.wrapAroundSkin = !1,
    this.wrapRGB = new XG.Vector3(1,1,1),
    this.map = null,
    this.lightMap = null,
    this.glossMap = null,
    this.specularMap = null,
    this.bumpMap = null,
    this.bumpScale = 1,
    this.normalMap = null,
    this.normalGlossMap = null,
    this.normalScale = new XG.Vector2(1,1),
    this.bumpDetailMap = null,
    this.normalDetailMap = null,
    this.detailScale = 1,
    this.detailRepeat = new XG.Vector2(1,1),
    this.fog = !0,
    this.vertexColors = !1,
    this.skinning = !1,
    this.morphTargets = !1,
    this.morphNormals = !1,
    this.lights = !0,
    this.setValues(e)
},
XG.PhongMaterial.prototype = Object.create(XG.Material.prototype),
XG.PhongMaterial.prototype.clone = function() {
    var e = new XG.PhongMaterial;
    return XG.Material.prototype.clone.call(this, e),
    e.color.copy(this.color),
    e.specular.copy(this.specular),
    e.shininess = this.shininess,
    e.metal = this.metal,
    e.parallax = this.parallax,
    e.parallaxScale = this.parallaxScale,
    e.parallaxRefineSteps = this.parallaxRefineSteps,
    e.wrapAround = this.wrapAround,
    e.wrapAroundSkin = this.wrapAroundSkin,
    e.wrapRGB.copy(this.wrapRGB),
    e.map = this.map,
    e.lightMap = this.lightMap,
    e.bumpMap = this.bumpMap,
    e.bumpScale = this.bumpScale,
    e.normalMap = this.normalMap,
    e.normalGlossMap = this.normalGlossMap,
    e.normalScale.copy(this.normalScale),
    e.bumpDetailMap = this.bumpDetailMap,
    e.normalDetailMap = this.normalDetailMap,
    e.detailScale = this.detailScale,
    e.detailRepeat.copy(this.detailRepeat),
    e.glossMap = this.glossMap,
    e.specularMap = this.specularMap,
    e.fog = this.fog,
    e.vertexColors = this.vertexColors,
    e.skinning = this.skinning,
    e.morphTargets = this.morphTargets,
    e.morphNormals = this.morphNormals,
    e
},
XG.DynamicParticleMaterial = function(e) {
    XG.Material.call(this),
    this.color = new XG.Color(16777215),
    this.intensity = 1,
    this.map = null,
    this.fog = !0,
    this.vertexColors = !1,
    this.particle = !0,
    this.particleSize = 1,
    this.particleSizeAttenuation = !0,
    this.time = 0,
    this.timeRange = 1,
    this.timeOffset = 0,
    this.numFrames = 1,
    this.frameDuration = 1,
    this.interpolateFrames = !0,
    this.additiveFactor = 0,
    this.lights = !1,
    this.setValues(e)
},
XG.DynamicParticleMaterial.prototype = Object.create(XG.Material.prototype),
XG.DynamicParticleMaterial.prototype.clone = function() {
    var e = new XG.DynamicParticleMaterial;
    return XG.Material.prototype.clone.call(this, e),
    e.color.copy(this.color),
    e.intensity = this.intensity,
    e.map = this.map,
    e.fog = this.fog,
    e.vertexColors = this.vertexColors,
    e.particleSize = this.particleSize,
    e.particleSizeAttenuation = this.particleSizeAttenuation,
    e.time = this.time,
    e.timeRange = this.timeRange,
    e.timeOffset = this.timeOffset,
    e.numFrames = this.numFrames,
    e.frameDuration = this.frameDuration,
    e.interpolateFrames = this.interpolateFrames,
    e.additiveFactor = this.additiveFactor,
    e.lights = this.lights,
    e
},
XG.ShaderMaterial = function(e) {
    XG.Material.call(this),
    this.fragmentShader = "void main() {}",
    this.vertexShader = "void main() {}",
    this.uniforms = {},
    this.defines = {},
    this.extensions = {},
    this.attributes = null,
    this.fog = !1,
    this.lights = !1,
    this.vertexColors = !1,
    this.skinning = !1,
    this.morphTargets = !1,
    this.morphNormals = !1,
    this.forceShadow = !1,
    this.setValues(e)
},
XG.ShaderMaterial.prototype = Object.create(XG.Material.prototype),
XG.ShaderMaterial.prototype.clone = function() {
    var e = new XG.ShaderMaterial;
    return XG.Material.prototype.clone.call(this, e),
    e.fragmentShader = this.fragmentShader,
    e.vertexShader = this.vertexShader,
    e.uniforms = XG.UniformsUtils.clone(this.uniforms),
    e.defines = this.defines,
    e.extensions = this.extensions,
    e.attributes = this.attributes,
    e.fog = this.fog,
    e.lights = this.lights,
    e.vertexColors = this.vertexColors,
    e.skinning = this.skinning,
    e.morphTargets = this.morphTargets,
    e.morphNormals = this.morphNormals,
    e.forceShadow = this.forceShadow,
    e
},
XG.SpriteMaterial = function(e) {
    void 0 === e && (e = {});
    var t = void 0 !== e.billboard ? e.billboard : !0
      , r = void 0 !== e.antialias ? e.antialias : !1
      , a = void 0 !== e.sdf ? e.sdf : !0
      , i = void 0 !== e.fog ? e.fog : !0
      , o = void 0 !== e.alphaTest ? e.alphaTest : r ? .01 : .5
      , n = void 0 !== e.epsilon ? e.epsilon : .1
      , s = void 0 !== e.fogDensity ? e.fogDensity : .015
      , l = void 0 !== e.fogColor ? e.fogColor : 0
      , h = void 0 !== e.color ? e.color : 16777215
      , d = XG.SpriteShader
      , u = {
        BILLBOARD: t,
        ANTIALIAS: r,
        SDF: a,
        FOG: i
    }
      , c = XG.UniformsUtils.clone(d.uniforms);
    c.map.value = e.textureAtlas,
    c.alphaTest.value = o,
    c.epsilon.value = n,
    c.fogDensity.value = s,
    c.fogColor.value.setHex(l),
    c.baseColor.value.setHex(h),
    r && (e.transparent = !0),
    e.alphaTest = o,
    e.vertexShader = d.vertexShader,
    e.fragmentShader = d.fragmentShader,
    e.extensions = d.extensions,
    e.uniforms = c,
    XG.ShaderMaterial.call(this, e),
    this.defines = u,
    this.uniforms = c
},
XG.SpriteMaterial.prototype = Object.create(XG.ShaderMaterial.prototype),
XG.Texture = function(e, t, r, a, i, o, n, s) {
    this.id = XG.TextureIdCount++,
    this.name = "",
    this.image = e,
    this.mipmaps = [],
    this.mipmapCount = 0,
    this.wrapS = void 0 !== t ? t : XG.ClampToEdgeWrapping,
    this.wrapT = void 0 !== r ? r : XG.ClampToEdgeWrapping,
    this.magFilter = void 0 !== a ? a : XG.LinearFilter,
    this.minFilter = void 0 !== i ? i : XG.LinearMipMapLinearFilter,
    this.anisotropy = void 0 !== s ? s : 1,
    this.format = void 0 !== o ? o : XG.RGBAFormat,
    this.type = void 0 !== n ? n : XG.UnsignedByteType,
    this.offset = new XG.Vector2(0,0),
    this.repeat = new XG.Vector2(1,1),
    this.generateMipmaps = !0,
    this.premultiplyAlpha = !1,
    this.flipY = !0,
    this.unpackAlignment = 4,
    this.needsUpdate = !1,
    this.onUpdate = null
},
XG.Texture.prototype = {
    constructor: XG.Texture,
    clone: function(e) {
        return void 0 === e && (e = new XG.Texture),
        e.image = this.image,
        e.mipmaps = this.mipmaps.slice(0),
        e.wrapS = this.wrapS,
        e.wrapT = this.wrapT,
        e.magFilter = this.magFilter,
        e.minFilter = this.minFilter,
        e.anisotropy = this.anisotropy,
        e.format = this.format,
        e.type = this.type,
        e.offset.copy(this.offset),
        e.repeat.copy(this.repeat),
        e.generateMipmaps = this.generateMipmaps,
        e.premultiplyAlpha = this.premultiplyAlpha,
        e.flipY = this.flipY,
        e.unpackAlignment = this.unpackAlignment,
        e
    }
},
XG.TextureIdCount = 0,
XG.CompressedTexture = function(e, t, r, a, i, o, n, s, l, h) {
    XG.Texture.call(this, null, o, n, s, l, a, i, h),
    this.image = {
        width: t,
        height: r
    },
    this.mipmaps = e,
    this.generateMipmaps = !1
},
XG.CompressedTexture.prototype = Object.create(XG.Texture.prototype),
XG.CompressedTexture.prototype.clone = function() {
    var e = new XG.CompressedTexture;
    return XG.Texture.prototype.clone.call(this, e),
    e
},
XG.DataTexture = function(e, t, r, a, i, o, n, s, l, h) {
    XG.Texture.call(this, null, o, n, s, l, a, i, h),
    this.image = {
        data: e,
        width: t,
        height: r
    }
},
XG.DataTexture.prototype = Object.create(XG.Texture.prototype),
XG.DataTexture.prototype.clone = function() {
    var e = new XG.DataTexture;
    return XG.Texture.prototype.clone.call(this, e),
    e
}