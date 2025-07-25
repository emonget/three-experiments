graph LR
    init("xg.split.init.js")
    style init fill:#add8e6

    core("xg.split.core.js")
    anim("xg.split.anim.js")
    effects("xg.split.effects.js")
    geoms("xg.split.geoms.js")
    shaders("xg.split.shaders.js")
    renderers("xg.split.renderers.js")
    misc("xg.split.misc.js")
    lights("xg.split.lights.js")
    loaders("xg.split.loaders.js")
    matex("xg.split.matex.js")
    physim("xg.split.physim.js")
    utils("xg.split.utils.js")

    core --> init
    anim --> core
    effects --> core
    effects --> geoms
    effects --> shaders
    effects --> renderers
    geoms --> core
    geoms --> misc
    lights --> core
    lights --> misc
    loaders --> core
    loaders --> matex
    loaders --> geoms
    loaders --> utils
    matex --> core
    misc --> core
    misc --> geoms
    physim --> core
    physim --> loaders
    physim --> geoms
    physim --> misc
    renderers --> core
    renderers --> matex
    renderers --> geoms
    renderers --> misc
    renderers --> lights
    renderers --> shaders
    shaders --> core
    shaders --> utils
    utils --> core
```

### XG Features by File

#### `xg.split.anim.js`
- `XG.Animation`
- `XG.AnimationIdCount`

#### `xg.split.core.js`
- `XG.Color`
- `XG.ColorKeywords`
- `XG.Math`
- `XG.Quaternion`
- `XG.Vector2`
- `XG.Vector3`
- `XG.Vector4`
- `XG.Matrix3`
- `XG.Matrix4`

#### `xg.split.effects.js`
- `XG.EffectComposer`

#### `xg.split.geoms.js`
- `XG.Geometry`
- `XG.GeometryIdCount`
- `XG.PlaneGeometry`
- `XG.TriangleGeometry`
- `XG.HeightfieldGeometry`
- `XG.BoxGeometry`
- `XG.SphereGeometry`
- `XG.CylinderGeometry`
- `XG.CapsuleGeometry`
- `XG.RandomGeometry`
- `XG.SpriteGeometry`
- `XG.Plane`
- `XG.Box3`
- `XG.Sphere`

#### `xg.split.init.js`
- `XG` (initialization and constants)

#### `xg.split.lights.js`
- `XG.Light`
- `XG.AreaLight`
- `XG.DayLight`
- `XG.DayLightCube`
- `XG.DirectionalLight`
- `XG.HemisphereLight`
- `XG.PointLight`
- `XG.SphereLight`
- `XG.TubeLight`
- `XG.SpotLight`
- `XG.ImageLight`
- `XG.LightProxy`
- `XG.SpotLightProxy`
- `XG.AreaLightProxy`
- `XG.DayLightProxy`
- `XG.DayLightCubeProxy`
- `XG.DirectionalLightProxy`
- `XG.HemisphereLightProxy`
- `XG.PointLightProxy`
- `XG.SphereLightProxy`
- `XG.TubeLightProxy`
- `XG.ImageLightProxy`
- `XG.LightProbe`
- `XG.LightProbesManager`

#### `xg.split.loaders.js`
- `XG.Loader`
- `XG.UTF8Loader`
- `XG.CTMLoader`
- `XG.JSONLoader`
- `CTM`
- `LZMA`

#### `xg.split.matex.js`
- `XG.Material`
- `XG.MaterialIdCount`
- `XG.EmissiveMaterial`
- `XG.PhongMaterial`
- `XG.DynamicParticleMaterial`
- `XG.ShaderMaterial`
- `XG.SpriteMaterial`
- `XG.Texture`
- `XG.TextureIdCount`
- `XG.CompressedTexture`
- `XG.DataTexture`

#### `xg.split.misc.js`
- `XG.paramTypedArrayToXG`
- `XG.paramXGToTypedArray`
- `XG.Projector`
- `XG.Frustum`
- `XG.GeometryUtils`
- `XG.Node`
- `XG.NodeIdCount`
- `XG.Bone`
- `XG.Scene`
- `XG.Gyroscope`
- `XG.Mesh`
- `XG.MorphMesh`
- `XG.MD2Character`
- `XG.SkinnedCharacter`
- `XG.SkinnedMesh`
- `XG.TriangleStrip`
- `XG.Particles`
- `XG.ImmediateRenderObject`
- `XG.MarchingCubes`
- `XG.Camera`
- `XG.OrthographicCamera`
- `XG.PerspectiveCamera`
- `XG.CubeCamera`
- `XG.FirstPersonControls`
- `XG.RenderTarget`
- `XG.RenderTargetCube`
- `XG.RenderTargetArray`
- `XG.AtmosphericFog`
- `XG.LinearFog`
- `XG.ExponentialFog`
- `XG.HeightFog`

#### `xg.split.physim.js`
- `XG.PhysicsSimulation`
- `loadPhysicsVehicle`

#### `xg.split.renderers.js`
- `XG.ForwardRenderer`
- `XG.DeferredRenderer`

#### `xg.split.shaders.js`
- `XG.UniformsUtils`
- `XG.ShaderChunk`
- `XG.UniformsLib`
- `XG.ShaderLib`
- `XG.DeferredUniformsLib`
- `XG.DeferredShaderChunk`
- `XG.DeferredShaders`
- `XG.ConvolutionShader`
- `XG.CopyShader`
- `XG.FXAAShader`
- `XG.SSAOShader`
- `XG.SSAOHorizontalBlurShader`
- `XG.SSAOVerticalBlurShader`
- `XG.SSAOBilateralHorizontalBlurShader`
- `XG.SSAOBilateralVerticalBlurShader`
- `XG.BloomHorizontalBlurShader`
- `XG.BloomVerticalBlurShader`
- `XG.BloomFilterShader`
- `XG.IBLDiffuseConvolutionShader`
- `XG.IBLDiffuseProbeShader`
- `XG.DOFBlurPass1Shader`
- `XG.DOFBlurPass2Shader`
- `XG.DOFShaderChunk`
- `XG.DOFBlurAmountShader`
- `XG.DepthOfFieldShader`
- `XG.DistanceShader`
- `XG.ChromaticAberrationShader`
- `XG.CLUTShader`
- `XG.SpriteShader`
- `XG.ShadowMapPlugin`

#### `xg.split.utils.js`
- `XG.DebugUtils`
- `XG.ImageUtils`
