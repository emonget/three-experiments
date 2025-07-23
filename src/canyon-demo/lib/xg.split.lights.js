/* eslint-disable */
import {XG} from "./XG.mod";
console.log("XG.split.lights");
export {};

XG.Light = function(e) {
    XG.Node.call(this),
    this.color = new XG.Color(e)
}
,
XG.Light.prototype = Object.create(XG.Node.prototype),
XG.AreaLight = function(e, t) {
    XG.Light.call(this, e),
    this.normal = new XG.Vector3(0,-1,0),
    this.right = new XG.Vector3(1,0,0),
    this.intensity = void 0 !== t ? t : 1,
    this.width = 1,
    this.height = 1,
    this.constantAttenuation = 1.5,
    this.linearAttenuation = .5,
    this.quadraticAttenuation = .1,
    this.texture = null,
    this.castShadow = !1,
    this.onlyShadow = !1,
    this.shadowCameraNear = 50,
    this.shadowCameraFar = 5e3,
    this.shadowCameraFov = 90,
    this.shadowCameraLeft = -500,
    this.shadowCameraRight = 500,
    this.shadowCameraTop = 500,
    this.shadowCameraBottom = -500,
    this.shadowCameraOrtho = !1,
    this.shadowCameraVisible = !1,
    this.shadowBias = 0,
    this.shadowDarkness = .5,
    this.shadowMapWidth = 512,
    this.shadowMapHeight = 512
}
,
XG.AreaLight.prototype = Object.create(XG.Light.prototype),
XG.DayLight = function(e, t, r, a, i) {
    XG.Light.call(this, e); 
    this.skyColor = new XG.Color(t);
    this.groundColor = new XG.Color(r);
    this.position = new XG.Vector3(0,100,0);
    this.hemiPosition = new XG.Vector3(0,100,0),
    this.target = new XG.Node,
    this.sunIntensity = void 0 !== a ? a : 1,
    this.hemiIntensity = void 0 !== i ? i : 1,
    this.distance = 0,
    this.castShadow = !1,
    this.shadowCameraNear = 50,
    this.shadowCameraFar = 5e3,
    this.shadowCameraLeft = -500,
    this.shadowCameraRight = 500,
    this.shadowCameraTop = 500,
    this.shadowCameraBottom = -500,
    this.shadowCameraVisible = !1,
    this.shadowBias = 0,
    this.shadowDarkness = .5,
    this.shadowMapWidth = 512,
    this.shadowMapHeight = 512,
    this.shadowCascade = !1,
    this.shadowCascadeOffset = new XG.Vector3(0,0,-1e3),
    this.shadowCascadeCount = 2,
    this.shadowCascadeBias = [0, 0, 0, 0],
    this.shadowCascadeWidth = [512, 512, 512, 512],
    this.shadowCascadeHeight = [512, 512, 512, 512],
    this.shadowCascadeNearZ = [-1, .99, .998],
    this.shadowCascadeFarZ = [.99, .998, 1],
    this.shadowCascadeArray = [],
    this.texture = null,
    this.textureCameraLeft = -500,
    this.textureCameraRight = 500,
    this.textureCameraTop = 500,
    this.textureCameraBottom = -500,
    this.textureCameraNear = 1,
    this.textureCameraFar = 5e3,
    this.textureWidth = 512,
    this.textureHeight = 512,
    this.textureBias = -4,
    this.castTransparentShadow = !1
}
,
XG.DayLight.prototype = Object.create(XG.Light.prototype),
XG.DayLightCube = function(e, t) {
    XG.Light.call(this, e);
    this.position.set(0,100,0);
    this.target = new XG.Node;
    this.intensity = void 0 !== t ? t : 1,
    this.distance = 0,
    this.textureSpecular = null,
    this.textureDiffuse = null,
    this.ambientIntensity = 1,
    this.castShadow = !1,
    this.shadowCameraNear = 50,
    this.shadowCameraFar = 5e3,
    this.shadowCameraLeft = -500,
    this.shadowCameraRight = 500,
    this.shadowCameraTop = 500,
    this.shadowCameraBottom = -500,
    this.shadowCameraVisible = !1,
    this.shadowBias = 0,
    this.shadowDarkness = .5,
    this.shadowMapWidth = 512,
    this.shadowMapHeight = 512,
    this.shadowCascade = !1,
    this.shadowCascadeOffset = new XG.Vector3(0,0,-1e3),
    this.shadowCascadeCount = 2,
    this.shadowCascadeBias = [0, 0, 0, 0],
    this.shadowCascadeWidth = [512, 512, 512, 512],
    this.shadowCascadeHeight = [512, 512, 512, 512],
    this.shadowCascadeNearZ = [-1, .99, .998],
    this.shadowCascadeFarZ = [.99, .998, 1],
    this.shadowCascadeArray = [],
    this.texture = null,
    this.textureCameraLeft = -500,
    this.textureCameraRight = 500,
    this.textureCameraTop = 500,
    this.textureCameraBottom = -500,
    this.textureCameraNear = 1,
    this.textureCameraFar = 5e3,
    this.textureWidth = 512,
    this.textureHeight = 512,
    this.textureBias = -4,
    this.castTransparentShadow = !1
}
,
XG.DayLightCube.prototype = Object.create(XG.Light.prototype),
XG.DirectionalLight = function(e, t) {
    XG.Light.call(this, e),
    this.position = new XG.Vector3(0,1,0),
    this.target = new XG.Node,
    this.intensity = void 0 !== t ? t : 1,
    this.distance = 0,
    this.castShadow = !1,
    this.onlyShadow = !1,
    this.shadowCameraNear = 50,
    this.shadowCameraFar = 5e3,
    this.shadowCameraLeft = -500,
    this.shadowCameraRight = 500,
    this.shadowCameraTop = 500,
    this.shadowCameraBottom = -500,
    this.shadowCameraVisible = !1,
    this.shadowBias = 0,
    this.shadowDarkness = .5,
    this.shadowMapWidth = 512,
    this.shadowMapHeight = 512,
    this.shadowCascade = !1,
    this.shadowCascadeOffset = new XG.Vector3(0,0,-1e3),
    this.shadowCascadeCount = 2,
    this.shadowCascadeBias = [0, 0, 0, 0],
    this.shadowCascadeWidth = [512, 512, 512, 512],
    this.shadowCascadeHeight = [512, 512, 512, 512],
    this.shadowCascadeNearZ = [-1, .99, .998],
    this.shadowCascadeFarZ = [.99, .998, 1],
    this.shadowCascadeArray = [],
    this.texture = null,
    this.textureCameraLeft = -500,
    this.textureCameraRight = 500,
    this.textureCameraTop = 500,
    this.textureCameraBottom = -500,
    this.textureCameraNear = 1,
    this.textureCameraFar = 5e3,
    this.textureWidth = 512,
    this.textureHeight = 512,
    this.textureBias = -4,
    this.castTransparentShadow = !1
}
,
XG.DirectionalLight.prototype = Object.create(XG.Light.prototype),
XG.HemisphereLight = function(e, t, r) {
    XG.Light.call(this, e),
    this.groundColor = new XG.Color(t),
    this.position = new XG.Vector3(0,100,0),
    this.intensity = void 0 !== r ? r : 1
}
,
XG.HemisphereLight.prototype = Object.create(XG.Light.prototype),
XG.PointLight = function(e, t, r) {
    XG.Light.call(this, e),
    this.position = new XG.Vector3(0,0,0),
    this.intensity = void 0 !== t ? t : 1,
    this.distance = void 0 !== r ? r : 0,
    this.castShadow = !1,
    this.onlyShadow = !1,
    this.shadowCameraNear = 50,
    this.shadowCameraFar = 5e3,
    this.shadowCameraVisible = !1,
    this.shadowBias = 0,
    this.shadowDarkness = .5,
    this.shadowMapWidth = 512,
    this.shadowMapHeight = 512
}
,
XG.PointLight.prototype = Object.create(XG.Light.prototype),
XG.SphereLight = function(e, t, r, a) {
    XG.Light.call(this, e),
    this.position = new XG.Vector3(0,0,0),
    this.intensity = void 0 !== t ? t : 1,
    this.distance = void 0 !== r ? r : 0,
    this.radius = void 0 !== a ? a : 1,
    this.castShadow = !1,
    this.onlyShadow = !1,
    this.shadowCameraNear = 50,
    this.shadowCameraFar = 5e3,
    this.shadowCameraVisible = !1,
    this.shadowBias = 0,
    this.shadowDarkness = .5,
    this.shadowMapWidth = 512,
    this.shadowMapHeight = 512,
    this.forwardShadowSide = 0
}
,
XG.SphereLight.prototype = Object.create(XG.Light.prototype),
XG.TubeLight = function(e, t, r, a, i) {
    XG.Light.call(this, e),
    this.position = new XG.Vector3(0,0,0),
    this.intensity = void 0 !== t ? t : 1,
    this.distance = void 0 !== r ? r : 0,
    this.radius = void 0 !== a ? a : .1,
    this.length = void 0 !== i ? a : 5,
    this.occlusionEnabled = !1,
    this.castShadow = !1,
    this.onlyShadow = !1,
    this.endPoint0 = new XG.Node,
    this.endPoint1 = new XG.Node,
    this.endPoint0.position.y = .5 * -i,
    this.endPoint1.position.y = .5 * i,
    this.add(this.endPoint0),
    this.add(this.endPoint1)
}
,
XG.TubeLight.prototype = Object.create(XG.Light.prototype),
XG.SpotLight = function(e, t, r, a, i) {
    XG.Light.call(this, e),
    this.position = new XG.Vector3(0,1,0),
    this.target = new XG.Node,
    this.intensity = void 0 !== t ? t : 1,
    this.distance = void 0 !== r ? r : 0,
    this.angle = void 0 !== a ? a : Math.PI / 2,
    this.exponent = void 0 !== i ? i : 10,
    this.castShadow = !1,
    this.onlyShadow = !1,
    this.shadowCameraNear = 50,
    this.shadowCameraFar = 5e3,
    this.shadowCameraFov = 50,
    this.shadowCameraVisible = !1,
    this.shadowBias = 0,
    this.shadowDarkness = .5,
    this.shadowMapWidth = 512,
    this.shadowMapHeight = 512,
    this.texture = null,
    this.textureCameraNear = 1,
    this.textureCameraFar = 5e3,
    this.textureCameraFov = 50,
    this.textureCameraAspectScale = 1,
    this.textureWidth = 512,
    this.textureHeight = 512,
    this.textureBias = -4,
    this.castTransparentShadow = !1
}
,
XG.SpotLight.prototype = Object.create(XG.Light.prototype),
XG.ImageLight = function(e, t, r) {
    XG.Light.call(this, 16777215),
    this.textureSpecular = e,
    this.textureDiffuse = t,
    this.textureMip = e,
    this.intensity = void 0 !== r ? r : 1,
    this.local = !1,
    this.size = new XG.Vector3(1,1,1)
}
,
XG.ImageLight.prototype = Object.create(XG.Light.prototype),
XG.LightProxy = function(e, t) {
    this.light = e,
    this.renderer = t
}
,
XG.LightProxy.prototype = Object.create(XG.Mesh.prototype),
XG.LightProxy.prototype.update = function(e) {
    var t = this.materials[0].uniforms;
    t.matProj && (t.matProj.value = e.projectionMatrix),
    t.matProjInverse && (t.matProjInverse.value = e.projectionMatrixInverse),
    t.matView && (t.matView.value = e.matrixWorldInverse),
    t.matViewInverse && (t.matViewInverse.value = e.matrixWorld),
    this.light && (this.visible = this.light.visible)
}
,
XG.LightProxy.prototype.resize = function(e, t) {
    var r = this.materials[0]
      , a = r.uniforms;
    a.viewSize && a.viewSize.value.set(e, t)
}
,
XG.LightProxy.prototype.setSamplers = function(e) {
    var t = this.renderer
      , r = e.uniforms
      , a = t.getUseMultipleRenderTargets();
    if (a) {
        var i = t.getCombinedTarget();
        r.viewSize.value.set(i.width, i.height),
        r.samplerDiffuseRGB && (r.samplerDiffuseRGB.value = i.colorTexture[0]),
        r.samplerSpecularRGB && (r.samplerSpecularRGB.value = i.colorTexture[1]),
        r.samplerWrapRGB && (r.samplerWrapRGB.value = i.colorTexture[2]),
        r.samplerNormal && (r.samplerNormal.value = i.colorTexture[3]),
        r.samplerDepth && (r.samplerDepth.value = t.useDepthTexture ? i.depthTexture : i.colorTexture[4])
    } else {
        var o = t.getColorTarget()
          , n = t.getNormalDepthTarget();
        r.viewSize.value.set(o.width, o.height),
        r.samplerColor && (r.samplerColor.value = o),
        r.samplerNormalDepth && (r.samplerNormalDepth.value = n)
    }
    var s = t.getSSAOTarget();
    r.samplerSSAO && (r.samplerSSAO.value = s)
}
,
XG.LightProxy.prototype.generateDefines = function() {
    var e = this.light
      , t = this.renderer
      , r = {};
    if (t.shadowMapEnabled && e && e.castShadow) {
        r.USE_SHADOWMAP = !0;
        var a = void 0 !== e.shadowMapType ? e.shadowMapType : t.shadowMapType;
        switch (a) {
        case XG.BasicShadowMap:
            r.SHADOWMAP_TYPE_BASIC = !0;
            break;
        case XG.PCFShadowMap:
            r.SHADOWMAP_TYPE_PCF = !0;
            break;
        case XG.PCFSoftShadowMap:
            r.SHADOWMAP_TYPE_PCF_SOFT = !0;
            break;
        case XG.PCFSoftHQShadowMap:
            r.SHADOWMAP_TYPE_PCF_SOFT_HQ = !0
        }
        r.SLOPE_DEPTH_BIAS = t.shadowMapSlopeDepthBias,
        r.SHADOWMAP_DEBUG = t.shadowMapDebug,
        r.DEPTH_TEXTURES = t.shadowMapUseDepthTextures && t.renderer.supportsDepthTextures()
    }
    return t.ssaoEnabled && e && (r.USE_SSAO = !0),
    r.USE_MRT = t.getUseMultipleRenderTargets(),
    r.TEXTURE_DEPTH = t.useDepthTexture,
    r.PROJECTED_TEXTURE = !!e.texture || !!e.castTransparentShadow,
    r.PROJECTED_SHADOW = !!e.castTransparentShadow,
    r
}
,
XG.LightProxy.prototype.setupDirectionalShadowmap = function(e) {
    var t = this.light
      , r = t.properties
      , a = this.renderer
      , i = a.renderer
      , o = !i.supportsDepthOnlyRenderTarget()
      , n = i.supportsLuminanceFloatRenderTarget() ? XG.LuminanceFormat : i.supportsRGBFloatRenderTarget() ? XG.RGBFormat : XG.RGBAFormat
      , s = {
        minFilter: XG.NearestFilter,
        magFilter: XG.NearestFilter,
        stencilBuffer: !1,
        format: n,
        type: XG.FloatType
    }
      , l = a.shadowMapUseDepthTextures && i.supportsDepthTextures()
      , h = {
        minFilter: XG.NearestFilter,
        magFilter: XG.NearestFilter,
        useColorTexture: o,
        stencilBuffer: !1,
        format: n,
        useDepthTexture: !0,
        depthTextureType: a.shadowMapDepthTextureType
    }
      , d = l ? h : s;
    r.shadowMap = [],
    r.shadowMatrixDeferred = [],
    r.shadowMatrixForward = [],
    r.shadowCamera = [],
    r.pointsWorld = [],
    r.pointsFrustum = [];
    for (var u = 0; e > u; u++) {
        var c = new XG.RenderTarget(t.shadowMapWidth,t.shadowMapHeight,d);
        c.generateMipmaps = !1,
        r.shadowMap[u] = c;
        var f = new XG.OrthographicCamera(t.shadowCameraLeft,t.shadowCameraRight,t.shadowCameraTop,t.shadowCameraBottom,t.shadowCameraNear,t.shadowCameraFar);
        if (r.shadowCamera[u] = f,
        r.shadowMatrixDeferred[u] = new XG.Matrix4,
        r.shadowMatrixForward[u] = new XG.Matrix4,
        t.shadowCascade) {
            r.pointsWorld[u] = [],
            r.pointsFrustum[u] = [];
            for (var p = r.pointsWorld[u], m = r.pointsFrustum[u], v = 0; 8 > v; v++)
                p[v] = new XG.Vector3,
                m[v] = new XG.Vector3;
            var g = t.shadowCascadeNearZ[u]
              , S = t.shadowCascadeFarZ[u];
            m[0].set(-1, -1, g),
            m[1].set(1, -1, g),
            m[2].set(-1, 1, g),
            m[3].set(1, 1, g),
            m[4].set(-1, -1, S),
            m[5].set(1, -1, S),
            m[6].set(-1, 1, S),
            m[7].set(1, 1, S)
        }
        r.shadowMapPars = new XG.Vector4(t.shadowMapWidth,t.shadowMapHeight,t.shadowDarkness,t.shadowBias)
    }
    t.properties.cascadeCount = e
}
,
XG.LightProxy.prototype.updateDirectionalShadowmap = function(e) {
    var t = this.light
      , r = this.materials[0].uniforms
      , a = t.properties;
    if (t.shadowCascade && !a.gyro) {
        var i = new XG.Gyroscope;
        i.position = t.shadowCascadeOffset,
        i.add(t),
        i.add(t.target),
        e.add(i),
        a.gyro = i;
        var o = e.getTopParent();
        if (void 0 !== o && o instanceof XG.Scene) {
            var n = new XG.Node
              , s = new XG.Node;
            o.add(n),
            o.add(s),
            n.position = t.position,
            s.position = t.target.position,
            t.properties.nonGyroLight = n,
            t.properties.nonGyroTarget = s
        } else
            console.error("XG.LightProxy.updateDirectionalShadowmap: can't find parent scene node")
    }
    for (var l = 0; l < a.cascadeCount; l++) {
        var h = a.shadowMatrixDeferred[l]
          , d = a.shadowMatrixForward[l]
          , u = a.shadowCamera[l]
          , c = a.shadowMap[l];
        h.multiply(u.projectionMatrix, u.matrixWorldInverse),
        d.multiply(XG.LightProxy.biasMatrix, h),
        h.multiplySelf(e.matrixWorld),
        r.matShadow.value[l] = h,
        r.samplerShadowMap.value[l] = c.useDepthTexture ? c.depthTexture : c
    }
    r.shadowDarkness.value = Math.sqrt(t.shadowDarkness),
    r.shadowBias.value = t.shadowBias,
    r.shadowMapSize.value.set(t.shadowMapWidth, t.shadowMapHeight)
}
,
XG.LightProxy.prototype.setupProjectedTexture = function() {
    var e = this.light
      , t = e.properties
      , r = new XG.OrthographicCamera(e.textureCameraLeft,e.textureCameraRight,e.textureCameraTop,e.textureCameraBottom,e.textureCameraNear,e.textureCameraFar);
    if (t.textureCamera = r,
    t.textureMatrixDeferred = new XG.Matrix4,
    e.castTransparentShadow) {
        var a = {
            minFilter: XG.LinearMipMapLinearFilter,
            magFilter: XG.LinearFilter,
            stencilBuffer: !1,
            format: XG.RGBAFormat,
            type: XG.UnsignedByteType
        }
          , i = new XG.RenderTarget(e.textureWidth,e.textureHeight,a);
        e.shadowCascade || e.textureWidth !== e.shadowMapWidth || e.textureHeight !== e.shadowMapHeight || (i.shareDepthFrom = t.shadowMap[0]),
        e.texture = i
    }
}
,
XG.LightProxy.prototype.updateProjectedTexture = function(e) {
    var t = this.light
      , r = this.materials[0].uniforms
      , a = (t.properties,
    t.properties.textureMatrixDeferred)
      , i = t.properties.textureCamera;
    if (i.left = t.textureCameraLeft,
    i.right = t.textureCameraRight,
    i.top = t.textureCameraTop,
    i.bottom = t.textureCameraBottom,
    i.near = t.textureCameraNear,
    i.far = t.textureCameraFar,
    i.updateProjectionMatrix(),
    t.properties.gyro)
        var o = t.properties.nonGyroLight
          , n = t.properties.nonGyroTarget;
    else
        var o = t
          , n = t.target;
    i.position.copy(o.matrixWorld.getPosition()),
    t.target && i.lookAt(n.matrixWorld.getPosition()),
    i.updateMatrixWorld(),
    i.matrixWorldInverse.getInverse(i.matrixWorld),
    a.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1),
    a.multiplySelf(i.projectionMatrix),
    a.multiplySelf(i.matrixWorldInverse),
    a.multiplySelf(e.matrixWorld),
    r.matTexture.value = a,
    r.samplerTexture.value = t.texture,
    r.textureBias.value = t.textureBias
}
,
XG.LightProxy.geometryLightSphere = new XG.SphereGeometry(1,16,8),
XG.LightProxy.geometryLightPlane = new XG.PlaneGeometry(2,2),
XG.LightProxy.geometryLightBox = new XG.BoxGeometry(1,1,1),
XG.LightProxy.positionVS = new XG.Vector3,
XG.LightProxy.directionVS = new XG.Vector3,
XG.LightProxy.rightVS = new XG.Vector3,
XG.LightProxy.normalVS = new XG.Vector3,
XG.LightProxy.upVS = new XG.Vector3,
XG.LightProxy.biasMatrix = new XG.Matrix4(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),
XG.SpotLightProxy = function(e, t) {
    XG.LightProxy.call(this, e, t);
    var r = XG.DeferredShaders.spotLight
      , a = XG.UniformsUtils.clone(r.uniforms)
      , i = this.generateDefines()
      , o = new XG.ShaderMaterial({
        uniforms: a,
        vertexShader: r.vertexShader,
        fragmentShader: r.fragmentShader,
        defines: i,
        blending: XG.AdditiveBlending,
        depthWrite: !1,
        depthTest: !1,
        transparent: !0
    });
    this.setSamplers(o);
    var n = XG.LightProxy.geometryLightPlane;
    XG.Mesh.call(this, n, o);
    var s = e.properties;
    if (e.castShadow && this.setupShadowmap(),
    e.texture || e.castTransparentShadow) {
        var l = e.textureCameraAspectScale;
        if (e.texture) {
            var h = e.texture.image;
            l *= h.width / h.height
        }
        var d = new XG.PerspectiveCamera(e.textureCameraFov,l,e.textureCameraNear,e.textureCameraFar);
        if (s.textureCamera = d,
        s.textureMatrixDeferred = new XG.Matrix4,
        e.castTransparentShadow) {
            var u = {
                minFilter: XG.LinearMipMapLinearFilter,
                magFilter: XG.LinearFilter,
                stencilBuffer: !1,
                format: XG.RGBAFormat,
                type: XG.UnsignedByteType
            }
              , c = new XG.RenderTarget(e.textureWidth,e.textureHeight,u);
            e.shadowCascade || e.textureWidth !== e.shadowMapWidth || e.textureHeight !== e.shadowMapHeight || (c.shareDepthFrom = s.shadowMap),
            e.texture = c
        }
    }
}
,
XG.SpotLightProxy.prototype = Object.create(XG.LightProxy.prototype),
XG.SpotLightProxy.prototype.setupShadowmap = function() {
    var e = this.light
      , t = e.properties
      , r = this.renderer
      , a = r.renderer
      , i = !a.supportsDepthOnlyRenderTarget()
      , o = a.supportsLuminanceFloatRenderTarget() ? XG.LuminanceFormat : a.supportsRGBFloatRenderTarget() ? XG.RGBFormat : XG.RGBAFormat
      , n = {
        minFilter: XG.NearestFilter,
        magFilter: XG.NearestFilter,
        stencilBuffer: !1,
        format: o,
        type: XG.FloatType
    }
      , s = r.shadowMapUseDepthTextures && a.supportsDepthTextures()
      , l = {
        minFilter: XG.NearestFilter,
        magFilter: XG.NearestFilter,
        useColorTexture: i,
        stencilBuffer: !1,
        format: o,
        useDepthTexture: !0,
        depthTextureType: r.shadowMapDepthTextureType
    }
      , h = s ? l : n
      , d = new XG.RenderTarget(e.shadowMapWidth,e.shadowMapHeight,h);
    d.wrapS = XG.MirroredRepeatWrapping,
    d.wrapT = XG.MirroredRepeatWrapping,
    d.generateMipmaps = !1,
    t.shadowMap = d;
    var u = e.shadowMapWidth / e.shadowMapHeight
      , c = new XG.PerspectiveCamera(e.shadowCameraFov,u,e.shadowCameraNear,e.shadowCameraFar);
    t.shadowCamera = c,
    t.shadowMatrixDeferred = new XG.Matrix4,
    t.shadowMatrixForward = new XG.Matrix4,
    t.shadowMapPars = new XG.Vector4(e.shadowMapWidth,e.shadowMapHeight,e.shadowDarkness,e.shadowBias)
}
,
XG.SpotLightProxy.prototype.update = function(e) {
    XG.LightProxy.prototype.update.call(this, e);
    var t = this.light
      , r = this.materials[0].uniforms
      , a = e.matrixWorldInverse
      , i = t.matrixWorld
      , o = XG.LightProxy.positionVS
      , n = XG.LightProxy.directionVS;
    o.copy(i.getPosition()),
    a.multiplyVector3(o),
    n.copy(i.getPosition()),
    n.subSelf(t.target.matrixWorld.getPosition()),
    n.normalize(),
    a.rotateAxis(n),
    r.lightPositionVS.value.copy(o),
    r.lightDirectionVS.value.copy(n),
    r.lightAngleCos.value = Math.cos(.5 * t.angle),
    r.lightDistance.value = t.distance;
    var s = t.intensity * t.intensity;
    if (r.lightIntensity.value = s,
    r.lightColor.value.copyGammaToLinear(t.color),
    t.castShadow) {
        var l = t.properties.shadowMatrixDeferred
          , h = t.properties.shadowMatrixForward
          , d = t.properties.shadowCamera
          , u = t.properties.shadowMap;
        l.multiply(d.projectionMatrix, d.matrixWorldInverse),
        h.multiply(XG.LightProxy.biasMatrix, l),
        l.multiplySelf(e.matrixWorld),
        r.matShadow.value = l,
        r.samplerShadowMap.value = u.useDepthTexture ? u.depthTexture : u,
        r.shadowDarkness.value = Math.sqrt(t.shadowDarkness),
        r.shadowBias.value = t.shadowBias,
        r.shadowMapSize.value.set(t.shadowMapWidth, t.shadowMapHeight)
    }
    if (t.texture) {
        var c = t.properties.textureMatrixDeferred
          , f = t.properties.textureCamera
          , p = t.texture.image ? t.texture.image : t.texture
          , m = p.width / p.height;
        f.fov = t.textureCameraFov,
        f.near = t.textureCameraNear,
        f.far = t.textureCameraFar,
        f.aspect = m * t.textureCameraAspectScale,
        f.updateProjectionMatrix(),
        f.position.copy(t.matrixWorld.getPosition()),
        t.target && f.lookAt(t.target.matrixWorld.getPosition()),
        f.updateMatrixWorld(),
        f.matrixWorldInverse.getInverse(f.matrixWorld),
        c.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1),
        c.multiplySelf(f.projectionMatrix),
        c.multiplySelf(f.matrixWorldInverse),
        c.multiplySelf(e.matrixWorld),
        r.matTexture.value = c,
        r.samplerTexture.value = t.texture,
        r.textureBias.value = t.textureBias
    }
}
,
XG.AreaLightProxy = function(e, t) {
    XG.LightProxy.call(this, e, t);
    var r = XG.DeferredShaders.areaLight
      , a = XG.UniformsUtils.clone(r.uniforms)
      , i = this.generateDefines();
    i.AREA_TEXTURE = !!e.texture;
    var o = new XG.ShaderMaterial({
        uniforms: a,
        vertexShader: r.vertexShader,
        fragmentShader: r.fragmentShader,
        defines: i,
        blending: XG.AdditiveBlending,
        depthWrite: !1,
        depthTest: !1,
        transparent: !0
    });
    this.setSamplers(o);
    var n = XG.LightProxy.geometryLightPlane;
    XG.Mesh.call(this, n, o),
    e.castShadow && this.setupShadowmap()
}
,
XG.AreaLightProxy.prototype = Object.create(XG.LightProxy.prototype),
XG.AreaLightProxy.prototype.setupShadowmap = function() {
    var e = this.light
      , t = e.properties
      , r = this.renderer
      , a = r.renderer
      , i = !a.supportsDepthOnlyRenderTarget()
      , o = a.supportsLuminanceFloatRenderTarget() ? XG.LuminanceFormat : a.supportsRGBFloatRenderTarget() ? XG.RGBFormat : XG.RGBAFormat
      , n = {
        minFilter: XG.NearestFilter,
        magFilter: XG.NearestFilter,
        stencilBuffer: !1,
        format: o,
        type: XG.FloatType
    }
      , s = r.shadowMapUseDepthTextures && a.supportsDepthTextures()
      , l = {
        minFilter: XG.NearestFilter,
        magFilter: XG.NearestFilter,
        useColorTexture: i,
        stencilBuffer: !1,
        format: o,
        useDepthTexture: !0,
        depthTextureType: r.shadowMapDepthTextureType
    }
      , h = s ? l : n
      , d = new XG.RenderTarget(e.shadowMapWidth,e.shadowMapHeight,h);
    if (d.generateMipmaps = !1,
    t.shadowMap = d,
    e.shadowCameraOrtho)
        var u = new XG.OrthographicCamera(e.shadowCameraLeft,e.shadowCameraRight,e.shadowCameraTop,e.shadowCameraBottom,e.shadowCameraNear,e.shadowCameraFar);
    else
        var c = e.shadowMapWidth / e.shadowMapHeight
          , u = new XG.PerspectiveCamera(e.shadowCameraFov,c,e.shadowCameraNear,e.shadowCameraFar);
    t.shadowCamera = u,
    t.shadowMatrixDeferred = new XG.Matrix4,
    t.shadowMatrixForward = new XG.Matrix4,
    t.shadowMapPars = new XG.Vector4(e.shadowMapWidth,e.shadowMapHeight,e.shadowDarkness,e.shadowBias)
}
,
XG.AreaLightProxy.prototype.update = function(e) {
    XG.LightProxy.prototype.update.call(this, e);
    var t = this.light
      , r = this.materials[0].uniforms
      , a = t.matrixWorld
      , i = e.matrixWorldInverse
      , o = XG.LightProxy.positionVS
      , n = XG.LightProxy.rightVS
      , s = XG.LightProxy.normalVS
      , l = XG.LightProxy.upVS;
    o.copy(a.getPosition()),
    i.multiplyVector3(o),
    r.lightPositionVS.value.copy(o),
    n.copy(t.right),
    s.copy(t.normal),
    a.rotateAxis(n),
    a.rotateAxis(s),
    i.rotateAxis(n),
    i.rotateAxis(s),
    l.cross(n, s),
    l.normalize(),
    r.lightRightVS.value.copy(n),
    r.lightNormalVS.value.copy(s),
    r.lightUpVS.value.copy(l),
    r.lightWidth.value = t.width,
    r.lightHeight.value = t.height,
    r.constantAttenuation.value = t.constantAttenuation,
    r.linearAttenuation.value = t.linearAttenuation,
    r.quadraticAttenuation.value = t.quadraticAttenuation,
    r.samplerTexture.value = t.texture;
    var h = t.intensity * t.intensity;
    if (r.lightIntensity.value = h,
    r.lightColor.value.copyGammaToLinear(t.color),
    t.castShadow) {
        var d = t.properties.shadowMatrixDeferred
          , u = t.properties.shadowMatrixForward
          , c = t.properties.shadowCamera
          , f = t.properties.shadowMap;
        d.multiply(c.projectionMatrix, c.matrixWorldInverse),
        u.multiply(XG.LightProxy.biasMatrix, d),
        d.multiplySelf(e.matrixWorld),
        r.matShadow.value = d,
        r.samplerShadowMap.value = f.useDepthTexture ? f.depthTexture : f,
        r.shadowDarkness.value = Math.sqrt(t.shadowDarkness),
        r.shadowBias.value = t.shadowBias,
        r.shadowMapSize.value.set(t.shadowMapWidth, t.shadowMapHeight)
    }
}
,
XG.DayLightProxy = function(e, t) {
    XG.LightProxy.call(this, e, t);
    var r = XG.DeferredShaders.dayLight
      , a = XG.UniformsUtils.clone(r.uniforms)
      , i = this.generateDefines(e)
      , o = e.shadowCascade ? e.shadowCascadeCount : 1;
    i.SHADOWMAP_COUNT = o;
    var n = new XG.ShaderMaterial({
        uniforms: a,
        vertexShader: r.vertexShader,
        fragmentShader: r.fragmentShader,
        defines: i,
        blending: XG.AdditiveBlending,
        depthWrite: !1,
        depthTest: !1,
        transparent: !0
    });
    this.setSamplers(n);
    var s = XG.LightProxy.geometryLightPlane;
    XG.Mesh.call(this, s, n),
    e.castShadow && this.setupDirectionalShadowmap(o),
    (e.texture || e.castTransparentShadow) && this.setupProjectedTexture()
}
,
XG.DayLightProxy.prototype = Object.create(XG.LightProxy.prototype),
XG.DayLightProxy.prototype.update = function(e) {
    XG.LightProxy.prototype.update.call(this, e);
    var t = this.light
      , r = this.materials[0].uniforms
      , a = XG.LightProxy.directionVS;
    a.copy(t.matrixWorld.getPosition()),
    a.subSelf(t.target.matrixWorld.getPosition()),
    a.normalize(),
    e.matrixWorldInverse.rotateAxis(a),
    r.lightDirectionVSSun.value.copy(a),
    a.copy(t.hemiPosition),
    a.normalize(),
    e.matrixWorldInverse.rotateAxis(a),
    r.lightDirectionVSHemi.value.copy(a);
    var i = t.sunIntensity * t.sunIntensity
      , o = t.hemiIntensity * t.hemiIntensity;
    r.lightIntensitySun.value = i,
    r.lightIntensityHemi.value = o,
    r.lightColorSun.value.copyGammaToLinear(t.color),
    r.lightColorSky.value.copyGammaToLinear(t.skyColor),
    r.lightColorGround.value.copyGammaToLinear(t.groundColor),
    t.castShadow && this.updateDirectionalShadowmap(e),
    t.texture && this.updateProjectedTexture(e)
}
,
XG.DayLightCubeProxy = function(e, t) {
    XG.LightProxy.call(this, e, t);
    var r = XG.DeferredShaders.dayLightCube
      , a = XG.UniformsUtils.clone(r.uniforms)
      , i = this.generateDefines(e)
      , o = {}
      , n = e.shadowCascade ? e.shadowCascadeCount : 1;
    i.SHADOWMAP_COUNT = n,
    t.specularMipFix && (i.SPECULAR_MIP_FIX = !0,
    o.OES_standard_derivatives = !0),
    t.renderer.supportsShaderTextureLod() && (o.EXT_shader_texture_lod = !0);
    var s = new XG.ShaderMaterial({
        uniforms: a,
        vertexShader: r.vertexShader,
        fragmentShader: r.fragmentShader,
        defines: i,
        extensions: o,
        blending: XG.AdditiveBlending,
        depthWrite: !1,
        depthTest: !1,
        transparent: !0
    });
    this.setSamplers(s);
    var l = XG.LightProxy.geometryLightPlane;
    XG.Mesh.call(this, l, s),
    e.castShadow && this.setupDirectionalShadowmap(n),
    (e.texture || e.castTransparentShadow) && this.setupProjectedTexture()
}
,
XG.DayLightCubeProxy.prototype = Object.create(XG.LightProxy.prototype),
XG.DayLightCubeProxy.prototype.update = function(e) {
    XG.LightProxy.prototype.update.call(this, e);
    var t = this.light
      , r = this.materials[0].uniforms
      , a = XG.LightProxy.directionVS;
    a.copy(t.matrixWorld.getPosition()),
    a.subSelf(t.target.matrixWorld.getPosition()),
    a.normalize(),
    e.matrixWorldInverse.rotateAxis(a),
    r.lightDirectionVSSun.value.copy(a),
    r.samplerSpecular.value = t.textureSpecular,
    r.samplerDiffuse.value = t.textureDiffuse,
    r.maxMipSpecular.value = t.textureSpecular.mipmapCount;
    var i = t.intensity * t.intensity
      , o = t.ambientIntensity * t.ambientIntensity;
    r.lightIntensitySun.value = i,
    r.lightIntensityAmbient.value = o,
    r.lightColorSun.value.copyGammaToLinear(t.color),
    t.castShadow && this.updateDirectionalShadowmap(e),
    t.texture && this.updateProjectedTexture(e)
}
,
XG.DirectionalLightProxy = function(e, t) {
    XG.LightProxy.call(this, e, t);
    var r = XG.DeferredShaders.directionalLight
      , a = XG.UniformsUtils.clone(r.uniforms)
      , i = this.generateDefines(e)
      , o = e.shadowCascade ? e.shadowCascadeCount : 1;
    i.SHADOWMAP_COUNT = o;
    var n = new XG.ShaderMaterial({
        uniforms: a,
        vertexShader: r.vertexShader,
        fragmentShader: r.fragmentShader,
        defines: i,
        blending: XG.AdditiveBlending,
        depthWrite: !1,
        depthTest: !1,
        transparent: !0
    });
    this.setSamplers(n);
    var s = XG.LightProxy.geometryLightPlane;
    XG.Mesh.call(this, s, n),
    e.castShadow && this.setupDirectionalShadowmap(o),
    (e.texture || e.castTransparentShadow) && this.setupProjectedTexture()
}
,
XG.DirectionalLightProxy.prototype = Object.create(XG.LightProxy.prototype),
XG.DirectionalLightProxy.prototype.update = function(e) {
    XG.LightProxy.prototype.update.call(this, e);
    var t = this.light
      , r = this.materials[0].uniforms
      , a = XG.LightProxy.directionVS;
    a.copy(t.matrixWorld.getPosition()),
    a.subSelf(t.target.matrixWorld.getPosition()),
    a.normalize(),
    e.matrixWorldInverse.rotateAxis(a),
    r.lightDirectionVS.value.copy(a);
    var i = t.intensity * t.intensity;
    r.lightIntensity.value = i,
    r.lightColor.value.copyGammaToLinear(t.color),
    t.castShadow && this.updateDirectionalShadowmap(e),
    t.texture && this.updateProjectedTexture(e)
}
,
XG.HemisphereLightProxy = function(e, t) {
    XG.LightProxy.call(this, e, t);
    var r = XG.DeferredShaders.hemisphereLight
      , a = XG.UniformsUtils.clone(r.uniforms)
      , i = this.generateDefines(e)
      , o = new XG.ShaderMaterial({
        uniforms: a,
        vertexShader: r.vertexShader,
        fragmentShader: r.fragmentShader,
        defines: i,
        blending: XG.AdditiveBlending,
        depthWrite: !1,
        depthTest: !1,
        transparent: !0
    });
    this.setSamplers(o);
    var n = XG.LightProxy.geometryLightPlane;
    XG.Mesh.call(this, n, o)
}
,
XG.HemisphereLightProxy.prototype = Object.create(XG.LightProxy.prototype),
XG.HemisphereLightProxy.prototype.update = function(e) {
    XG.LightProxy.prototype.update.call(this, e);
    var t = this.light
      , r = this.materials[0].uniforms
      , a = XG.LightProxy.directionVS;
    a.copy(t.matrixWorld.getPosition()),
    a.normalize(),
    e.matrixWorldInverse.rotateAxis(a),
    r.lightDirectionVS.value.copy(a);
    var i = t.intensity * t.intensity;
    r.lightIntensity.value = i,
    r.lightColorSky.value.copyGammaToLinear(t.color),
    r.lightColorGround.value.copyGammaToLinear(t.groundColor)
}
,
XG.PointLightProxy = function(e, t) {
    XG.LightProxy.call(this, e, t);
    var r = XG.DeferredShaders.pointLight
      , a = XG.UniformsUtils.clone(r.uniforms)
      , i = this.generateDefines();
    i.SHADOWMAP_COUNT = 6;
    var o, n = new XG.ShaderMaterial({
        uniforms: a,
        vertexShader: r.vertexShader,
        fragmentShader: r.fragmentShader,
        defines: i,
        blending: XG.AdditiveBlending,
        depthWrite: !1,
        transparent: !0
    });
    e.distance > 0 ? (o = XG.LightProxy.geometryLightSphere,
    n.depthTest = !0,
    n.side = XG.BackSide) : (o = XG.LightProxy.geometryLightPlane,
    n.depthTest = !1,
    n.side = XG.FrontSide),
    this.setSamplers(n),
    XG.Mesh.call(this, o, n),
    e.castShadow && this.setupShadowmap()
}
,
XG.PointLightProxy.prototype = Object.create(XG.LightProxy.prototype),
XG.PointLightProxy.prototype.setupShadowmap = function() {
    var e = this.light
      , t = e.properties
      , r = this.renderer
      , a = r.renderer;
    t.shadowMap = [],
    t.shadowCamera = [],
    t.shadowMatrixDeferred = [],
    t.shadowMatrixForward = [];
    for (var i = !a.supportsDepthOnlyRenderTarget(), o = a.supportsLuminanceFloatRenderTarget() ? XG.LuminanceFormat : a.supportsRGBFloatRenderTarget() ? XG.RGBFormat : XG.RGBAFormat, n = {
        minFilter: XG.NearestFilter,
        magFilter: XG.NearestFilter,
        stencilBuffer: !1,
        format: o,
        type: XG.FloatType
    }, s = r.shadowMapUseDepthTextures && a.supportsDepthTextures(), l = {
        minFilter: XG.NearestFilter,
        magFilter: XG.NearestFilter,
        useColorTexture: i,
        stencilBuffer: !1,
        format: o,
        useDepthTexture: !0,
        depthTextureType: r.shadowMapDepthTextureType
    }, h = s ? l : n, d = [new XG.Vector3(0,-1,0), new XG.Vector3(0,-1,0), new XG.Vector3(0,0,1), new XG.Vector3(0,0,-1), new XG.Vector3(0,-1,0), new XG.Vector3(0,-1,0)], u = [new XG.Vector3(1,0,0), new XG.Vector3(-1,0,0), new XG.Vector3(0,1,0), new XG.Vector3(0,-1,0), new XG.Vector3(0,0,1), new XG.Vector3(0,0,-1)], c = 0; 6 > c; c++) {
        var f = new XG.RenderTarget(e.shadowMapWidth,e.shadowMapHeight,h);
        f.generateMipmaps = !1,
        t.shadowMap[c] = f;
        var p = e.shadowMapWidth / e.shadowMapHeight
          , m = new XG.PerspectiveCamera(90,p,e.shadowCameraNear,e.shadowCameraFar);
        m.up.copy(d[c]),
        m.lookAt(u[c]),
        t.shadowCamera[c] = m,
        t.shadowMatrixDeferred[c] = new XG.Matrix4,
        t.shadowMatrixForward[c] = new XG.Matrix4
    }
}
,
XG.PointLightProxy.prototype.update = function(e) {
    XG.LightProxy.prototype.update.call(this, e);
    var t = this.light
      , r = this.materials[0].uniforms
      , a = t.properties
      , i = t.distance;
    if (i > 0) {
        var o = XG.LightProxy.positionVS;
        this.scale.set(1, 1, 1).multiplyScalar(i),
        r.lightDistance.value = i,
        o.copy(t.matrixWorld.getPosition()),
        e.matrixWorldInverse.multiplyVector3(o),
        r.lightPositionVS.value.copy(o),
        this.position.copy(t.matrixWorld.getPosition())
    } else
        r.lightDistance.value = 1 / 0;
    var n = t.intensity * t.intensity;
    if (r.lightIntensity.value = n,
    r.lightColor.value.copyGammaToLinear(t.color),
    t.castShadow) {
        for (var s = 0; 6 > s; s++) {
            var l = a.shadowMatrixDeferred[s]
              , h = a.shadowMatrixForward[s]
              , d = a.shadowCamera[s]
              , u = a.shadowMap[s];
            l.multiply(d.projectionMatrix, d.matrixWorldInverse),
            h.multiply(XG.LightProxy.biasMatrix, l),
            l.multiplySelf(e.matrixWorld),
            r.matShadow.value[s] = l,
            r.samplerShadowMap.value[s] = u.useDepthTexture ? u.depthTexture : u
        }
        r.shadowDarkness.value = Math.sqrt(t.shadowDarkness),
        r.shadowBias.value = t.shadowBias,
        r.shadowMapSize.value.set(t.shadowMapWidth, t.shadowMapHeight)
    }
}
,
XG.SphereLightProxy = function(e, t) {
    XG.LightProxy.call(this, e, t);
    var r = XG.DeferredShaders.sphereLight
      , a = XG.UniformsUtils.clone(r.uniforms)
      , i = this.generateDefines();
    i.SHADOWMAP_COUNT = 6;
    var o, n = new XG.ShaderMaterial({
        uniforms: a,
        vertexShader: r.vertexShader,
        fragmentShader: r.fragmentShader,
        defines: i,
        blending: XG.AdditiveBlending,
        depthWrite: !1,
        transparent: !0
    });
    e.distance > 0 ? (o = XG.LightProxy.geometryLightSphere,
    n.depthTest = !0,
    n.side = XG.BackSide) : (o = XG.LightProxy.geometryLightPlane,
    n.depthTest = !1,
    n.side = XG.FrontSide),
    this.setSamplers(n),
    XG.Mesh.call(this, o, n),
    e.castShadow && this.setupShadowmap()
}
,
XG.SphereLightProxy.prototype = Object.create(XG.LightProxy.prototype),
XG.SphereLightProxy.prototype.setupShadowmap = function() {
    var e = this.light
      , t = e.properties
      , r = this.renderer
      , a = r.renderer;
    t.shadowMap = [],
    t.shadowCamera = [],
    t.shadowMatrixDeferred = [],
    t.shadowMatrixForward = [];
    for (var i = !a.supportsDepthOnlyRenderTarget(), o = a.supportsLuminanceFloatRenderTarget() ? XG.LuminanceFormat : a.supportsRGBFloatRenderTarget() ? XG.RGBFormat : XG.RGBAFormat, n = {
        minFilter: XG.NearestFilter,
        magFilter: XG.NearestFilter,
        stencilBuffer: !1,
        format: o,
        type: XG.FloatType
    }, s = r.shadowMapUseDepthTextures && a.supportsDepthTextures(), l = {
        minFilter: XG.NearestFilter,
        magFilter: XG.NearestFilter,
        useColorTexture: i,
        stencilBuffer: !1,
        format: o,
        useDepthTexture: !0,
        depthTextureType: r.shadowMapDepthTextureType
    }, h = s ? l : n, d = [new XG.Vector3(0,-1,0), new XG.Vector3(0,-1,0), new XG.Vector3(0,0,1), new XG.Vector3(0,0,-1), new XG.Vector3(0,-1,0), new XG.Vector3(0,-1,0)], u = [new XG.Vector3(1,0,0), new XG.Vector3(-1,0,0), new XG.Vector3(0,1,0), new XG.Vector3(0,-1,0), new XG.Vector3(0,0,1), new XG.Vector3(0,0,-1)], c = 0; 6 > c; c++) {
        var f = new XG.RenderTarget(e.shadowMapWidth,e.shadowMapHeight,h);
        f.generateMipmaps = !1,
        t.shadowMap[c] = f;
        var p = e.shadowMapWidth / e.shadowMapHeight
          , m = new XG.PerspectiveCamera(90,p,e.shadowCameraNear,e.shadowCameraFar);
        m.up.copy(d[c]),
        m.lookAt(u[c]),
        t.shadowCamera[c] = m,
        t.shadowMatrixDeferred[c] = new XG.Matrix4,
        t.shadowMatrixForward[c] = new XG.Matrix4
    }
    t.shadowMapPars = new XG.Vector4(e.shadowMapWidth,e.shadowMapHeight,e.shadowDarkness,e.shadowBias)
}
,
XG.SphereLightProxy.prototype.update = function(e) {
    XG.LightProxy.prototype.update.call(this, e);
    var t = this.light
      , r = this.materials[0].uniforms
      , a = t.properties
      , i = t.distance;
    if (i > 0) {
        var o = XG.LightProxy.positionVS;
        this.scale.set(1, 1, 1).multiplyScalar(i),
        r.lightDistance.value = i,
        o.copy(t.matrixWorld.getPosition()),
        e.matrixWorldInverse.multiplyVector3(o),
        r.lightPositionVS.value.copy(o),
        this.position.copy(t.matrixWorld.getPosition())
    } else
        r.lightDistance.value = 1 / 0;
    r.lightRadius.value = t.radius;
    var n = t.intensity * t.intensity;
    if (r.lightIntensity.value = n,
    r.lightColor.value.copyGammaToLinear(t.color),
    t.castShadow) {
        for (var s = 0; 6 > s; s++) {
            var l = a.shadowMatrixDeferred[s]
              , h = a.shadowMatrixForward[s]
              , d = a.shadowCamera[s]
              , u = a.shadowMap[s];
            l.multiply(d.projectionMatrix, d.matrixWorldInverse),
            h.multiply(XG.LightProxy.biasMatrix, l),
            l.multiplySelf(e.matrixWorld),
            r.matShadow.value[s] = l,
            r.samplerShadowMap.value[s] = u.useDepthTexture ? u.depthTexture : u
        }
        r.shadowDarkness.value = Math.sqrt(t.shadowDarkness),
        r.shadowBias.value = t.shadowBias,
        r.shadowMapSize.value.set(t.shadowMapWidth, t.shadowMapHeight)
    }
}
,
XG.TubeLightProxy = function(e, t) {
    XG.LightProxy.call(this, e, t);
    var r = XG.DeferredShaders.tubeLight
      , a = XG.UniformsUtils.clone(r.uniforms)
      , i = this.generateDefines();
    e.occlusionEnabled && (i.OCCLUSION_ENABLED = !0);
    var o = new XG.ShaderMaterial({
        uniforms: a,
        vertexShader: r.vertexShader,
        fragmentShader: r.fragmentShader,
        defines: i,
        blending: XG.AdditiveBlending,
        depthWrite: !1,
        depthTest: !1,
        transparent: !0,
        side: XG.FrontSide
    })
      , n = XG.LightProxy.geometryLightPlane;
    this.setSamplers(o),
    XG.Mesh.call(this, n, o)
}
,
XG.TubeLightProxy.prototype = Object.create(XG.LightProxy.prototype),
XG.TubeLightProxy.prototype.update = function(e) {
    XG.LightProxy.prototype.update.call(this, e);
    var t = this.light
      , r = this.materials[0].uniforms
      , a = XG.LightProxy.positionVS;
    a.copy(t.endPoint0.matrixWorld.getPosition()),
    e.matrixWorldInverse.multiplyVector3(a),
    r.lightPosition0VS.value.copy(a),
    a.copy(t.endPoint1.matrixWorld.getPosition()),
    e.matrixWorldInverse.multiplyVector3(a),
    r.lightPosition1VS.value.copy(a),
    r.lightDistance.value = t.distance,
    r.lightRadius.value = t.radius;
    var i = t.intensity * t.intensity;
    r.lightIntensity.value = i,
    r.lightColor.value.copyGammaToLinear(t.color)
}
,
XG.ImageLightProxy = function(e, t) {
    XG.LightProxy.call(this, e, t);
    var r = XG.DeferredShaders.imageLight
      , a = XG.UniformsUtils.clone(r.uniforms)
      , i = this.generateDefines()
      , o = {};
    e.textureSpecular instanceof XG.RenderTargetCube && (i.CUBE_SPECULAR_LINEAR = !0),
    e.textureDiffuse instanceof XG.RenderTargetCube && (i.CUBE_DIFFUSE_LINEAR = !0),
    e.local && (i.LIGHT_LOCAL = !0),
    t.specularMipFix && (i.SPECULAR_MIP_FIX = !0,
    o.OES_standard_derivatives = !0),
    t.renderer.supportsShaderTextureLod() && (o.EXT_shader_texture_lod = !0);
    var n = new XG.ShaderMaterial({
        uniforms: a,
        vertexShader: r.vertexShader,
        fragmentShader: r.fragmentShader,
        defines: i,
        extensions: o,
        blending: XG.AdditiveBlending,
        depthWrite: !1,
        transparent: !0
    });
    this.setSamplers(n);
    var s;
    e.local ? (s = XG.LightProxy.geometryLightBox,
    n.depthTest = !0,
    n.side = XG.BackSide) : (s = XG.LightProxy.geometryLightPlane,
    n.depthTest = !1,
    n.side = XG.FrontSide),
    XG.Mesh.call(this, s, n)
}
,
XG.ImageLightProxy.prototype = Object.create(XG.LightProxy.prototype),
XG.ImageLightProxy.prototype.update = function(e) {
    XG.LightProxy.prototype.update.call(this, e);
    var t = this.light
      , r = this.materials[0].uniforms;
    r.samplerSpecular.value = t.textureSpecular,
    r.samplerDiffuse.value = t.textureDiffuse,
    r.samplerMip.value = t.textureMip,
    r.maxMipSpecular.value = t.textureSpecular.mipmapCount;
    var a = t.intensity * t.intensity;
    if (r.lightIntensity.value = a,
    t.local) {
        var i = t.size
          , o = t.matrixWorld.getPosition();
        this.position.copy(o),
        this.scale.copy(i),
        r.lightSize.value.copy(i).multiplyScalar(.5),
        r.lightPositionWS.value.copy(o)
    }
}

// Light Probe


XG.LightProbe = function(e, t, r, a) {
    this.bounces = 0;
    var i = void 0 !== r ? r : XG.FloatType
      , o = void 0 !== a ? a : XG.RGBAFormat
      , n = {
        format: o,
        type: i,
        magFilter: XG.LinearFilter,
        minFilter: XG.LinearMipMapLinearFilter,
        stencilBuffer: !1
    }
      , s = {
        format: o,
        type: i,
        magFilter: XG.LinearFilter,
        minFilter: XG.LinearFilter,
        stencilBuffer: !1
    };
    this.specularCube = new XG.RenderTargetCube(e,e,n),
    this.diffuseCube = new XG.RenderTargetCube(t,t,s);
    var l = XG.IBLDiffuseProbeShader
      , h = XG.UniformsUtils.clone(l.uniforms);
    h.tCube.value = this.diffuseCube;
    var d = new XG.ShaderMaterial({
        vertexShader: l.vertexShader,
        fragmentShader: l.fragmentShader,
        uniforms: h,
        transparent: !0
    })
      , u = XG.IBLDiffuseConvolutionShader
      , c = XG.UniformsUtils.clone(u.uniforms);
    c.tCube.value = this.specularCube,
    this.diffuseConvolutionMaterial = new XG.ShaderMaterial({
        vertexShader: u.vertexShader,
        fragmentShader: u.fragmentShader,
        uniforms: c,
        side: XG.BackSide,
        transparent: !0
    });
    var f = XG.LightProbe.sphereGeometry;
    XG.Mesh.call(this, f, d),
    this.renderDepth = 1
}
,
XG.LightProbe.prototype = Object.create(XG.Mesh.prototype),
XG.LightProbe.sphereGeometry = new XG.SphereGeometry(1,32,16),
XG.LightProbesManager = function(renderer, scene, dynObjs) {
    this.renderer = renderer,
    this.scene = scene,
    this.dynamicObjects = dynObjs,
    this.defaultSpecularSize = 128,
    this.defaultDiffuseSize = 16,
    this.defaultProbeTextureType = XG.FloatType,
    this.probesList = [],
    this.convolutionScene = new XG.Scene,
    this.sceneCamera = new XG.CubeCamera(1,1e3),
    this.convolutionCamera = new XG.CubeCamera(1,1e3),
    this.scene.add(this.sceneCamera),
    this.convolutionScene.add(this.convolutionCamera);
    var a = new XG.SphereGeometry(2,8,4);
    this.convolutionMesh = new XG.Mesh(a,null),
    this.convolutionScene.add(this.convolutionMesh),
    this.maxBounces = 1,
    this.maxProbesPerFrame = 1
}
,
XG.LightProbesManager.prototype.createProbe = function(e=this.defaultSpecularSize, t=this.defaultDiffuseSize) {
    var r = this.renderer.renderer ? this.renderer.renderer : this.renderer;
    var RTFormat = r.supportsRGBFloatRenderTarget() ? XG.RGBFormat : XG.RGBAFormat;
    var texType = this.defaultProbeTextureType
    var lightProbeInst = new XG.LightProbe(e,t,texType,RTFormat);
    return this.probesList.push(lightProbeInst),
    this.dynamicObjects.push(lightProbeInst),
    lightProbeInst
}
,
XG.LightProbesManager.prototype.update = function() {
    var e, t, r, a = this.dynamicObjects;
    for (e = 0,
    t = a.length; t > e; e++)
        r = a[e],
        r.properties.oldVisible = r.visible,
        r.visible = !1;
    var i = this.renderer
      , o = this.probesList
      , n = 0;
    for (e = 0,
    t = o.length; t > e; e++) {
        var s = o[e];
        if (!(s.bounces >= this.maxBounces)) {
            var l = s.specularCube
              , h = s.diffuseCube;
            if (this.sceneCamera.position.copy(s.position),
            this.convolutionMesh.materials[0] = s.diffuseConvolutionMaterial,
            i.renderCube(this.scene, this.sceneCamera, l),
            i.renderCube(this.convolutionScene, this.convolutionCamera, h),
            s.bounces += 1,
            n += 1,
            n >= this.maxProbesPerFrame)
                break
        }
    }
    for (e = 0,
    t = a.length; t > e; e++)
        r = a[e],
        r.visible = r.properties.oldVisible
}
,
XG.LightProbesManager.prototype.refreshProbes = function() {
    for (var e = this.probesList, t = 0, r = e.length; r > t; t++) {
        var a = e[t];
        a.bounces = 0
    }
}