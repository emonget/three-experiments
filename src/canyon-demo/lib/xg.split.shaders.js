/* eslint-disable */
import {XG} from "./XG.mod";
console.log("XG.split.shaders");
export {};

XG.UniformsUtils = {
    merge: function(e) {
        var t, r, a, i = {};
        for (t = 0; t < e.length; t++) {
            a = this.clone(e[t]);
            for (r in a)
                i[r] = a[r]
        }
        return i
    },
    clone: function(e) {
        var t, r, a, i = {};
        for (t in e) {
            i[t] = {};
            for (r in e[t])
                a = e[t][r],
                i[t][r] = a instanceof XG.Color || a instanceof XG.Vector2 || a instanceof XG.Vector3 || a instanceof XG.Vector4 || a instanceof XG.Quaternion || a instanceof XG.Matrix3 || a instanceof XG.Matrix4 || a instanceof XG.Texture ? a.clone() : a instanceof Array ? a.slice() : a
        }
        return i
    },
    cloneDefines: function(e) {
        var t, r = {};
        for (t in e)
            r[t] = e[t];
        return r
    }
}

XG.ShaderChunk = {},
    XG.UniformsLib = {},
    XG.ShaderLib = {},
    XG.UniformsLib.common = {
        map: {
            type: "t",
            value: null
        },
        offsetRepeat: {
            type: "v4",
            value: new XG.Vector4(0, 0, 1, 1)
        },
        lightMap: {
            type: "t",
            value: null
        },
        brightness: {
            type: "f",
            value: 1
        },
        whitePoint: {
            type: "f",
            value: 1
        }
    },
    XG.UniformsLib.bump = {
        bumpMap: {
            type: "t",
            value: null
        },
        bumpScale: {
            type: "f",
            value: 1
        },
        bumpDetailMap: {
            type: "t",
            value: null
        }
    },
    XG.UniformsLib.normalmap = {
        normalMap: {
            type: "t",
            value: null
        },
        normalScale: {
            type: "v2",
            value: new XG.Vector2(1, 1)
        },
        normalDetailMap: {
            type: "t",
            value: null
        }
    },
    XG.UniformsLib.particle = {
        particleSize: {
            type: "f",
            value: 1
        },
        screenWidth: {
            type: "f",
            value: 1920
        }
    },
    XG.UniformsLib.fogAtmo = {
        fogColor: {
            type: "c",
            value: new XG.Color(0)
        },
        fogStrength: {
            type: "f",
            value: .1
        },
        fogStart: {
            type: "f",
            value: 100
        }
    },
    XG.ShaderChunk.fogAtmoFragmentPars = ["#ifdef FOG_ENABLED", "uniform vec3 fogColor;", "uniform float fogStrength;", "uniform float fogStart;", "vec3 addFog( vec3 color, float depth ) {", "float fogFactor = depth / ( cameraNearFar.y - cameraNearFar.x );", "fogFactor *= smoothstep( 0.0, fogStart, depth );", "fogFactor = clamp( fogFactor, 0.0, fogStrength );", "return mix( color, fogColor, fogFactor );", "}", "#endif"].join("\n"),
    XG.ShaderChunk.linearDepthFragmentPars = ["float linearizeDepth( float depth, vec2 cameraNearFar ) {", "return -cameraNearFar.y * cameraNearFar.x / ( depth * ( cameraNearFar.y - cameraNearFar.x ) - cameraNearFar.y );", "}"].join("\n"),
    XG.ShaderChunk.color_pars_fragment = ["#ifdef USE_COLOR", "varying vec3 vColor;", "#endif"].join("\n"),
    XG.ShaderChunk.color_fragment = ["#ifdef USE_COLOR", "gl_FragColor.rgb *= vColor;", "#endif"].join("\n"),
    XG.ShaderChunk.color_pars_vertex = ["#ifdef USE_COLOR", "varying vec3 vColor;", "#endif"].join("\n"),
    XG.ShaderChunk.color_vertex = ["#ifdef USE_COLOR", "#ifdef GAMMA_INPUT", "vColor = color * color;", "#else", "vColor = color;", "#endif", "#endif"].join("\n"),
    XG.ShaderChunk.map_pars_vertex = ["#if !defined( PARTICLE ) && ( defined( USE_MAP ) || defined( USE_LIGHTMAP ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined ( USE_NORMALGLOSSMAP ) || defined ( USE_GLOSSMAP ) || defined( USE_SPECULARMAP ) )", "varying vec2 vUv;", "uniform vec4 offsetRepeat;", "#endif"].join("\n"),
    XG.ShaderChunk.map_pars_fragment = ["#if !defined( PARTICLE ) && ( defined( USE_MAP ) || defined( USE_LIGHTMAP ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( USE_NORMALGLOSSMAP ) || defined ( USE_GLOSSMAP ) || defined( USE_SPECULARMAP ) )", "varying vec2 vUv;", "#endif", "#ifdef USE_MAP", "uniform sampler2D map;", "#endif"].join("\n"),
    XG.ShaderChunk.map_vertex = ["#if !defined( PARTICLE ) && ( defined( USE_MAP ) || defined( USE_LIGHTMAP ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( USE_BUMPDETAILMAP ) || defined( USE_NORMALDETAILMAP ) || defined( USE_NORMALGLOSSMAP ) || defined ( USE_GLOSSMAP ) || defined( USE_SPECULARMAP ) )", "vUv = uv * offsetRepeat.zw + offsetRepeat.xy;", "#endif"].join("\n"),
    XG.ShaderChunk.map_fragment = ["#ifdef USE_MAP", "vec2 texCoord;", "#ifdef PARTICLE", "texCoord = vec2( gl_PointCoord.x, 1.0 - gl_PointCoord.y );", "#else", "texCoord = uvCoord;", "#endif", "vec4 texelColor = texture2D( map, texCoord );", "#ifdef GAMMA_INPUT", "texelColor.xyz *= texelColor.xyz;", "#endif", "gl_FragColor = gl_FragColor * texelColor;", "#endif"].join("\n"),
    XG.ShaderChunk.specularmap_pars_fragment = ["#ifdef USE_SPECULARMAP", "uniform sampler2D specularMap;", "#endif"].join("\n"),
    XG.ShaderChunk.specularmap_fragment = ["vec3 specularMapColor;", "#ifdef USE_SPECULARMAP", "vec4 texelSpecular = texture2D( specularMap, uvCoord );", "specularMapColor = texelSpecular.rgb;", "#else", "specularMapColor = vec3( 1.0 );", "#endif"].join("\n"),
    XG.ShaderChunk.glossmap_pars_fragment = ["#ifdef USE_GLOSSMAP", "uniform sampler2D glossMap;", "#endif"].join("\n"),
    XG.ShaderChunk.lightmap_pars_fragment = ["#ifdef USE_LIGHTMAP", "uniform sampler2D lightMap;", "#endif"].join("\n"),
    XG.ShaderChunk.lightmap_fragment = ["#ifdef USE_LIGHTMAP", "float lightMapIntensity = texture2D( lightMap, uvCoord ).r;", "#else", "float lightMapIntensity = 1.0;", "#endif"].join("\n"),
    XG.ShaderChunk.bumpmap_pars_fragment = ["#ifdef USE_BUMPDETAILMAP", "uniform sampler2D bumpDetailMap;", "#endif", "#ifdef USE_BUMPMAP", "uniform sampler2D bumpMap;", "uniform float bumpScale;", "vec2 dHdxy_fwd( const in sampler2D sourceMap, const in vec2 texCoord, const in float sourceScale ) {", "vec2 dSTdx = dFdx( texCoord );", "vec2 dSTdy = dFdy( texCoord );", "float Hll = sourceScale * texture2D( sourceMap, texCoord ).x;", "float dBx = sourceScale * texture2D( sourceMap, texCoord + dSTdx ).x - Hll;", "float dBy = sourceScale * texture2D( sourceMap, texCoord + dSTdy ).x - Hll;", "return vec2( dBx, dBy );", "}", "vec3 perturbNormalArb( const in vec3 surf_pos, const in vec3 surf_norm, const in vec2 dHdxy ) {", "vec3 vSigmaX = dFdx( surf_pos );", "vec3 vSigmaY = dFdy( surf_pos );", "vec3 vN = surf_norm;", "vec3 R1 = cross( vSigmaY, vN );", "vec3 R2 = cross( vN, vSigmaX );", "float fDet = dot( vSigmaX, R1 );", "vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );", "return normalize( abs( fDet ) * surf_norm - vGrad );", "}", "#endif"].join("\n"),
    XG.ShaderChunk.normalmap_pars_fragment = ["#ifdef USE_NORMALDETAILMAP", "uniform sampler2D normalDetailMap;", "#endif", "#if defined( USE_NORMALMAP ) || defined( USE_NORMALGLOSSMAP ) || defined( USE_NORMALDETAILMAP )", "uniform sampler2D normalMap;", "uniform vec2 normalScale;", "vec3 perturbNormal2Arb( const in vec3 eye_pos, const in vec3 surf_norm, const in vec3 normal_pixel, const in vec2 texCoord ) {", "vec3 q0 = dFdx( eye_pos.xyz );", "vec3 q1 = dFdy( eye_pos.xyz );", "vec2 st0 = dFdx( texCoord.st );", "vec2 st1 = dFdy( texCoord.st );", "vec3 S = normalize(  q0 * st1.t - q1 * st0.t );", "vec3 T = normalize( -q0 * st1.s + q1 * st0.s );", "vec3 N = normalize( surf_norm );", "vec3 mapN = normal_pixel * 2.0 - 1.0;", "mapN.xy = normalScale * mapN.xy;", "mat3 tsn = mat3( S, T, N );", "return normalize( tsn * mapN );", "}", "#endif"].join("\n"),
    XG.ShaderChunk.parallax_pars_fragment = ["#if defined( USE_PARALLAX ) && defined( USE_BUMPMAP )", "uniform float parallaxScale;", "vec2 computeParallaxProjection( const in vec3 surf_pos, const in vec3 surf_norm, const in vec3 surf_view, const in vec2 texCoord ) {", "vec2 TexDx = dFdx( texCoord );", "vec2 TexDy = dFdy( texCoord );", "vec3 vSigmaX = dFdx( surf_pos );", "vec3 vSigmaY = dFdy( surf_pos );", "vec3 vN = surf_norm;", "vec3 vR1 = cross( vSigmaY, vN );", "vec3 vR2 = cross( vN, vSigmaX );", "float fDet = dot( vSigmaX, vR1 );", "vec3 vV = surf_view;", "vec2 vProjVscr = ( 1.0 / fDet ) * vec2( dot( vR1, vV ), dot( vR2, vV ) );", "vec2 vProjVtex = TexDx * vProjVscr.x + TexDy * vProjVscr.y;", "return vProjVtex;", "}", "#endif"].join("\n"),
    XG.ShaderChunk.parallax_fragment = ["#if defined( USE_PARALLAX ) && defined( USE_BUMPMAP )", "float height = parallaxScale * ( 2.0 * texture2D( bumpMap, vUv ).x - 1.0 );", "vec2 parallaxProjection = computeParallaxProjection( vViewPosition, normal, eyeVector, vUv );", "vec2 uvOffset = parallaxProjection * height;", "uvCoord += uvOffset;", "#ifdef PARALLAX_REFINE_STEPS", "for ( int i = 0; i < PARALLAX_REFINE_STEPS; i ++ ) {", "height += parallaxScale * ( texture2D( bumpMap, uvCoord ).x - 1.0 );", "uvOffset = parallaxProjection * height;", "uvCoord = vUv + uvOffset;", "}", "#endif", "#endif"].join("\n"),
    XG.ShaderChunk.skinning_pars_vertex = ["#ifdef USE_SKINNING", "#ifdef BONE_TEXTURE", "uniform sampler2D boneTexture;", "mat4 getBoneMatrix( const in float i ) {", "float j = i * 4.0;", "float x = mod( j, N_BONE_PIXEL_X );", "float y = floor( j / N_BONE_PIXEL_X );", "const float dx = 1.0 / N_BONE_PIXEL_X;", "const float dy = 1.0 / N_BONE_PIXEL_Y;", "y = dy * ( y + 0.5 );", "vec4 v1 = texture2D( boneTexture, vec2( dx * ( x + 0.5 ), y ) );", "vec4 v2 = texture2D( boneTexture, vec2( dx * ( x + 1.5 ), y ) );", "vec4 v3 = texture2D( boneTexture, vec2( dx * ( x + 2.5 ), y ) );", "vec4 v4 = texture2D( boneTexture, vec2( dx * ( x + 3.5 ), y ) );", "mat4 bone = mat4( v1, v2, v3, v4 );", "return bone;", "}", "#else", "uniform mat4 boneGlobalMatrices[ MAX_BONES ];", "mat4 getBoneMatrix( const in float i ) {", "mat4 bone = boneGlobalMatrices[ int(i) ];", "return bone;", "}", "#endif", "#endif"].join("\n"),
    XG.ShaderChunk.skinbase_vertex = ["#ifdef USE_SKINNING", "mat4 boneMatX = getBoneMatrix( skinIndex.x );", "mat4 boneMatY = getBoneMatrix( skinIndex.y );", "#endif"].join("\n"),
    XG.ShaderChunk.skinning_vertex = ["#ifdef USE_SKINNING", "#ifdef USE_MORPHTARGETS", "vec4 skinVertex = vec4( morphed, 1.0 );", "#else", "vec4 skinVertex = vec4( position, 1.0 );", "#endif", "vec4 skinned  = boneMatX * skinVertex * skinWeight.x;", "skinned 	  += boneMatY * skinVertex * skinWeight.y;", "#endif"].join("\n"),
    XG.ShaderChunk.morphtarget_pars_vertex = ["#ifdef USE_MORPHTARGETS", "uniform float morphTargetInfluences[ 4 ];", "#endif"].join("\n"),
    XG.ShaderChunk.morphtarget_vertex = ["#ifdef USE_MORPHTARGETS", "vec3 morphed = vec3( 0.0 );", "morphed += ( morphTarget0 - position ) * morphTargetInfluences[ 0 ];", "#if MAX_MORPHTARGETS > 1", "morphed += ( morphTarget1 - position ) * morphTargetInfluences[ 1 ];", "#if MAX_MORPHTARGETS > 2", "morphed += ( morphTarget2 - position ) * morphTargetInfluences[ 2 ];", "#if MAX_MORPHTARGETS > 3", "morphed += ( morphTarget3 - position ) * morphTargetInfluences[ 3 ];", "#endif", "#endif", "#endif", "morphed += position;", "#endif"].join("\n"),
    XG.ShaderChunk.default_vertex = ["vec4 mvPosition;", "#ifdef USE_SKINNING", "mvPosition = modelViewMatrix * skinned;", "#endif", "#if !defined( USE_SKINNING ) && defined( USE_MORPHTARGETS )", "mvPosition = modelViewMatrix * vec4( morphed, 1.0 );", "#endif", "#if !defined( USE_SKINNING ) && ! defined( USE_MORPHTARGETS )", "mvPosition = modelViewMatrix * vec4( position, 1.0 );", "#endif", "gl_Position = projectionMatrix * mvPosition;"].join("\n"),
    XG.ShaderChunk.morphnormal_vertex = ["#ifdef USE_MORPHNORMALS", "vec3 morphedNormal = vec3( 0.0 );", "morphedNormal +=  ( morphNormal0 - normal ) * morphTargetInfluences[ 0 ];", "#if MAX_MORPHNORMALS > 1", "morphedNormal +=  ( morphNormal1 - normal ) * morphTargetInfluences[ 1 ];", "#if MAX_MORPHNORMALS > 2", "morphedNormal +=  ( morphNormal2 - normal ) * morphTargetInfluences[ 2 ];", "#if MAX_MORPHNORMALS > 3", "morphedNormal +=  ( morphNormal3 - normal ) * morphTargetInfluences[ 3 ];", "#endif", "#endif", "#endif", "morphedNormal += normal;", "#endif"].join("\n"),
    XG.ShaderChunk.skinnormal_vertex = ["#ifdef USE_SKINNING", "mat4 skinMatrix = skinWeight.x * boneMatX;", "skinMatrix 	+= skinWeight.y * boneMatY;", "#ifdef USE_MORPHNORMALS", "vec4 skinnedNormal = skinMatrix * vec4( morphedNormal, 0.0 );", "#else", "vec4 skinnedNormal = skinMatrix * vec4( normal, 0.0 );", "#endif", "#endif"].join("\n"),
    XG.ShaderChunk.defaultnormal_vertex = ["vec3 objectNormal;", "#ifdef USE_SKINNING", "objectNormal = skinnedNormal.xyz;", "#endif", "#if !defined( USE_SKINNING ) && defined( USE_MORPHNORMALS )", "objectNormal = morphedNormal;", "#endif", "#if !defined( USE_SKINNING ) && ! defined( USE_MORPHNORMALS )", "objectNormal = normal;", "#endif", "#ifdef FLIP_SIDED", "objectNormal = -objectNormal;", "#endif", "vec3 transformedNormal = normalMatrix * objectNormal;"].join("\n"),
    XG.ShaderChunk.particle_pars_vertex = ["#ifdef PARTICLE", "uniform float particleSize;", "uniform float screenWidth;", "#endif"].join("\n"),
    XG.ShaderChunk.particle_vertex = ["#ifdef PARTICLE", "#ifdef USE_PARTICLE_SIZEATTENUATION", "vec4 projectedCorner = projectionMatrix * vec4( 0.5 * particleSize, 0.5 * particleSize, mvPosition.z, mvPosition.w );", "gl_PointSize = screenWidth * projectedCorner.x / projectedCorner.w;", "#else", "gl_PointSize = particleSize;", "#endif", "#endif"].join("\n"),
    XG.ShaderChunk.tonemappingFragmentPars = ["#ifdef TONEMAPPING", "const vec3 GAMMA = vec3( 1.0 / 2.2 );", "const vec3 LUMA = vec3( 0.2126, 0.7152, 0.0722 );", "uniform float brightness;", "uniform float whitePoint;", "#ifdef TONEMAP_UNCHARTED", "const float A = 0.15;", "const float B = 0.50;", "const float C = 0.10;", "const float D = 0.20;", "const float E = 0.02;", "const float F = 0.30;", "const float W = 11.2;", "vec3 Uncharted2Tonemap( vec3 x ) {", "return ( ( x * ( A * x + C * B ) + D * E ) / ( x * ( A * x + B ) + D * F ) ) - E / F;", "}", "#endif", "vec3 applyTonemapping( vec3 inColor, float inBrightness, float inWhitePoint ) {", "vec3 outColor = inColor * inBrightness;", "#if defined( TONEMAP_SIMPLE )", "outColor = sqrt( outColor );", "#elif defined( TONEMAP_LINEAR )", "outColor = pow( outColor, GAMMA );", "#elif defined( TONEMAP_REINHARD )", "outColor = outColor / ( 1.0 + outColor );", "outColor = pow( outColor, GAMMA );", "#elif defined( TONEMAP_REINHARD_LUMA )", "float luma = dot( outColor, LUMA );", "float toneMappedLuma = luma / ( 1.0 + luma );", "outColor *= toneMappedLuma / luma;", "outColor = pow( outColor, GAMMA );", "#elif defined( TONEMAP_REINHARD_WHITE )", "float white = 2.0 * inWhitePoint;", "float luma = dot( outColor, LUMA );", "float toneMappedLuma = luma * ( 1.0 + luma / ( white * white ) ) / ( 1.0 + luma );", "outColor *= toneMappedLuma / luma;", "outColor = pow( outColor, GAMMA );", "#elif defined( TONEMAP_FILMIC )", "vec3 x = max( vec3( 0.0 ), outColor - 0.004 );", "outColor = ( x * ( 6.2 * x + 0.5 ) ) / ( x * ( 6.2 * x + 1.7 ) + 0.06 );", "#elif defined( TONEMAP_FILMIC_2015 )", "vec4 vh = vec4( outColor, inWhitePoint );", "vec4 va = ( 1.425 * vh ) + 0.05;", "vec4 vf = ( ( vh * va + 0.004 ) / ( ( vh * ( va + 0.55 ) + 0.0491 ) ) ) - 0.0821;", "outColor = vf.rgb / vf.www;", "outColor = pow( outColor, GAMMA );", "#elif defined( TONEMAP_PHOTOGRAPHIC )", "const float exposureBias = 3.0;", "const float saturationBias = 1.3;", "outColor = 1.0 - exp2( -exposureBias * outColor );", "outColor = pow( outColor, vec3( saturationBias / 2.2 ) );", "#elif defined( TONEMAP_UNCHARTED )", "float exposureBias = 2.0;", "vec3 curr = Uncharted2Tonemap( exposureBias * outColor );", "float white = W * inWhitePoint;", "vec3 whiteScale = vec3( 1.0 ) / Uncharted2Tonemap( vec3( white ) );", "vec3 color = curr * whiteScale;", "outColor = pow( color, GAMMA );", "#endif", "return outColor;", "}", "#endif"].join("\n"),
    XG.ShaderChunk.ditheringFragmentPars = ["#ifdef DITHERING_ENABLED", "float nrand( vec2 n ) {", "return fract( sin( dot( n.xy, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 );", "}", "vec3 applyDithering( vec3 inColor, vec2 rndSeed ) {", "float rnd = nrand( rndSeed ) - 0.5;", "inColor.rgb += rnd/255.0;", "return inColor;", "}", "#endif"].join("\n"),
    XG.ShaderChunk.vertexShaderFullscreenTriangle = ["void main() {", "gl_Position = vec4( position.xyz, 1.0 );", "}"].join("\n"),
    XG.ShaderChunk.vertexShaderFullscreenTriangleUV = ["varying vec2 vUv;", "void main() {", "vUv = uv;", "gl_Position = vec4( position.xyz, 1.0 );", "}"].join("\n"),
    XG.ShaderChunk.vertexShaderGeometry = ["void main() { ", "vec4 mvPosition = modelViewMatrix * vec4( position, 1.0 );", "gl_Position = projectionMatrix * mvPosition;", "}"].join("\n"),
    XG.ShaderChunk.fog_pars_fragment = ["#ifdef USE_FOG", "uniform vec3 fogColor;", "#if defined( EXPONENTIAL_FOG )", "uniform float fogDensity;", "#elif defined( LINEAR_FOG )", "uniform vec2 fogNearFar;", "#elif defined( ATMOSPHERIC_FOG )", "uniform vec2 fogStartStrength;", "#endif", "#endif"].join("\n"),
    XG.ShaderChunk.fog_fragment = ["#ifdef USE_FOG", "float depth = gl_FragCoord.z / gl_FragCoord.w;", "float fogFactor = 0.0;", "#if defined( EXPONENTIAL_FOG )", "const float LOG2 = 1.442695;", "fogFactor = exp2( - fogDensity * fogDensity * depth * depth * LOG2 );", "fogFactor = 1.0 - clamp( fogFactor, 0.0, 1.0 );", "#elif defined( LINEAR_FOG )", "fogFactor = smoothstep( fogNearFar.x, fogNearFar.y, depth );", "#elif defined( ATMOSPHERIC_FOG )", "float linearDepth = linearizeDepth( vClipPosition.z / vClipPosition.w, cameraNearFar );", "fogFactor = linearDepth / ( cameraNearFar.y - cameraNearFar.x );", "fogFactor *= smoothstep( 0.0, fogStartStrength.x, linearDepth );", "fogFactor = clamp( fogFactor, 0.0, fogStartStrength.y );", "#endif", "gl_FragColor = mix( gl_FragColor, vec4( fogColor, gl_FragColor.w ), fogFactor );", "#endif"].join("\n"),
    XG.ShaderChunk.height_fog_pars_fragment = ["#ifdef USE_HEIGHT_FOG", "uniform float fogHeight;", "uniform float fogVisibilityDistance;", "uniform float fogFadeSpeed;", "uniform vec3 fogShallowDepthColor;", "uniform vec3 fogDeepDepthColor;", "uniform vec3 fogRgbExtinctionDistance;", "#endif"].join("\n"),
    XG.ShaderChunk.height_fog_fragment = ["#ifdef USE_HEIGHT_FOG", "vec3 u = vertexPositionWS.xyz - cameraPosition;", "vec3 w = cameraPosition - vec3( 0.0, fogHeight, 0.0 );", "vec3 n = vec3( 0.0, 1.0, 0.0 );", "float D = dot( n, u );", "float N = -dot( n, w );", "float sI = N / D;", "vec3 intersectionPosition = cameraPosition + sI * u;", "float fogThickness = length( intersectionPosition - vertexPositionWS.xyz );", "if ( vertexPositionWS.y > fogHeight ) {", "fogThickness = 0.0;", "}", "float fogThickness2 = intersectionPosition.y - vertexPositionWS.y;", "if ( cameraPosition.y < fogHeight ) {", "}", "float r1 = clamp( fogFadeSpeed * fogThickness / fogVisibilityDistance, 0.0, 1.0 );", "vec3 r2 = clamp( fogThickness2 / fogRgbExtinctionDistance, 0.0, 1.0 );", "gl_FragColor.xyz = mix( mix( gl_FragColor.xyz, fogShallowDepthColor * globalLightFactor, r1 ), fogDeepDepthColor * globalLightFactor, r2 );", "#endif"].join("\n"),
    XG.ShaderChunk.worldpos_vertex = ["#if defined( USE_SHADOWMAP )", "#ifdef USE_SKINNING", "vec4 worldPosition = modelMatrix * skinned;", "#endif", "#if defined( USE_MORPHTARGETS ) && ! defined( USE_SKINNING )", "vec4 worldPosition = modelMatrix * vec4( morphed, 1.0 );", "#endif", "#if ! defined( USE_MORPHTARGETS ) && ! defined( USE_SKINNING )", "vec4 worldPosition = modelMatrix * vec4( position, 1.0 );", "#endif", "#endif"].join("\n"),
    XG.ShaderChunk.area_lights_utils = ["#if MAX_AREA_LIGHTS > 0", "vec3 projectOnPlane( vec3 point, vec3 planeCenter, vec3 planeNorm ) {", "return point - dot( point - planeCenter, planeNorm ) * planeNorm;", "}", "bool sideOfPlane( vec3 point, vec3 planeCenter, vec3 planeNorm ) {", "return ( dot( point - planeCenter, planeNorm ) >= 0.0 );", "}", "vec3 linePlaneIntersect( vec3 lp, vec3 lv, vec3 pc, vec3 pn ) {", "return lp + lv * ( dot( pn, pc - lp ) / dot( pn, lv ) );", "}", "float calculateAttenuation( float dist, float constantAttenuation, float linearAttenuation, float quadraticAttenuation ) {", "return ( 1.0 / ( constantAttenuation + linearAttenuation * dist + quadraticAttenuation * dist * dist ) );", "}", "#endif"].join("\n"),
    XG.ShaderChunk.lights_phong_pars_fragment = ["#if MAX_DIR_LIGHTS > 0", "uniform vec3 directionalLightColor[ MAX_DIR_LIGHTS ];", "uniform vec3 directionalLightDirectionVS[ MAX_DIR_LIGHTS ];", "uniform int directionalLightPars[ MAX_DIR_LIGHTS ];", "#endif", "#if MAX_HEMI_LIGHTS > 0", "uniform vec3 hemisphereLightSkyColor[ MAX_HEMI_LIGHTS ];", "uniform vec3 hemisphereLightGroundColor[ MAX_HEMI_LIGHTS ];", "uniform vec3 hemisphereLightDirectionVS[ MAX_HEMI_LIGHTS ];", "#endif", "#if MAX_POINT_LIGHTS > 0", "uniform vec3 pointLightColor[ MAX_POINT_LIGHTS ];", "uniform vec3 pointLightPositionVS[ MAX_POINT_LIGHTS ];", "uniform float pointLightDistance[ MAX_POINT_LIGHTS ];", "#endif", "#if MAX_SPHERE_LIGHTS > 0", "uniform vec3 sphereLightColor[ MAX_SPHERE_LIGHTS ];", "uniform vec3 sphereLightPositionVS[ MAX_SPHERE_LIGHTS ];", "uniform vec3 sphereLightPars[ MAX_SPHERE_LIGHTS ];", "#endif", "#if MAX_TUBE_LIGHTS > 0", "uniform vec3 tubeLightColor[ MAX_TUBE_LIGHTS ];", "uniform vec3 tubeLightPosition0VS[ MAX_TUBE_LIGHTS ];", "uniform vec3 tubeLightPosition1VS[ MAX_TUBE_LIGHTS ];", "uniform vec2 tubeLightPars[ MAX_TUBE_LIGHTS ];", "#endif", "#if MAX_SPOT_LIGHTS > 0", "uniform vec3 spotLightColor[ MAX_SPOT_LIGHTS ];", "uniform vec3 spotLightPositionVS[ MAX_SPOT_LIGHTS ];", "uniform vec3 spotLightDirectionVS[ MAX_SPOT_LIGHTS ];", "uniform vec4 spotLightPars[ MAX_SPOT_LIGHTS ];", "#endif", "#if MAX_AREA_LIGHTS > 0", "uniform vec3 areaLightColor[ MAX_AREA_LIGHTS ];", "uniform vec3 areaLightPosition[ MAX_AREA_LIGHTS ];", "uniform vec3 areaLightNormal[ MAX_AREA_LIGHTS ];", "uniform vec3 areaLightRight[ MAX_AREA_LIGHTS ];", "uniform vec3 areaLightUp[ MAX_AREA_LIGHTS ];", "uniform vec4 areaLightPars[ MAX_AREA_LIGHTS ];", "uniform vec3 areaLightAttenuation[ MAX_AREA_LIGHTS ];", "#ifdef AREA_TEXTURE", "uniform sampler2D areaLightTexture[ MAX_AREA_LIGHTS ];", "#endif", "#endif", "#if MAX_IMAGE_LIGHTS > 0", "#if !defined( SUPPORTS_TEXTURE_LOD )", "uniform samplerCube imageLightTextureMip[ MAX_IMAGE_LIGHTS ];", "#endif", "uniform samplerCube imageLightTextureDiffuse[ MAX_IMAGE_LIGHTS ];", "uniform samplerCube imageLightTextureSpecular[ MAX_IMAGE_LIGHTS ];", "uniform vec3 imageLightPars[ MAX_IMAGE_LIGHTS ];", "uniform vec3 imageLightPositionWS[ MAX_IMAGE_LIGHTS ];", "uniform vec3 imageLightSize[ MAX_IMAGE_LIGHTS ];", "#endif", "#if MAX_IMAGE_LIGHTS > 0 || defined( USE_HEIGHT_FOG )", "uniform mat4 viewInverseMatrix;", "#endif", "#if MAX_IMAGE_LIGHTS > 0 || MAX_HEMI_LIGHTS > 0", "vec3 EnvironmentBRDF( float gloss, float dotNV, vec3 rf0 ) {", "vec4 t = vec4( 1.0 / 0.96, 0.475, ( 0.0275 - 0.25 * 0.04 ) / 0.96, 0.25 );", "t *= vec4( gloss );", "t += vec4( 0.0, 0.0, ( 0.015 - 0.75 * 0.04 ) / 0.96, 0.75 );", "float a0 = t.x * min( t.y, exp2( -9.28 * dotNV ) ) + t.z;", "float a1 = t.w;", "return clamp( a0 + rf0 * ( a1 - a0 ), 0.0, 1.0 );", "}", "#endif", "#ifdef WRAP_AROUND", "uniform vec3 wrapRGB;", "#endif", "float SmithGeometryFactor1( vec3 L, vec3 V, vec3 N, float shininess ) {", "vec3 H = L + V;", "float dotVN = dot( V, N );", "float dotVH = dot( V, H );", "if ( ( dotVH / dotVN ) <= 0.0 ) return 0.0;", "float f = acos( dotVN );", "float a = sqrt( 0.5 * shininess + 1.0 ) / tan( f );", "float G = 1.0;", "if ( a < 1.6 )", "G = ( 3.535 * a + 2.181 * a * a ) / ( 1.0 + 2.276 * a + 2.577 * a * a );", "return G;", "}", "float SmithGeometryFactor2( float dotLN, vec3 V, vec3 N, float shininess ) {", "float dotNV = max( dot( N, V ), 0.0 );", "float a = 1.0 / ( sqrt( 0.7854 * shininess + 1.571 ) );", "return 1.0 / ( ( dotLN * ( 1.0 - a ) + a ) * ( dotNV * ( 1.0 - a ) + a ) );", "}", "float KelemenGeometryFactor( float dotLH ) {", "return 1.0 / ( dotLH * dotLH );", "}", "float GGX_SchlickGeometryFactor_V1( in float k, in float dotNX ) {", "return dotNX / ( dotNX * ( 1.0 - k ) + k );", "}", "float GGX_SchlickGeometryFactor_V2( in float k, in float dotNX ) {", "return 1.0 / ( dotNX + sqrt( k + ( 1.0 - k ) * dotNX * dotNX ) );", "}", "float saturate( float x ) {", "return clamp( x, 0.0, 1.0 );", "}", "vec3 saturate( vec3 x ) {", "return clamp( x, vec3( 0.0 ), vec3( 1.0 ) );", "}", "float GGX_Specular( in float m, in vec3 n, in vec3 h, in vec3 v, in vec3 l ) {", "float nDotH = saturate( dot( n, h ) );", "float nDotL = saturate( dot( n, l ) );", "float nDotV = saturate( dot( n, v ) );", "float nDotH2 = nDotH * nDotH;", "float m2 = pow( m, 4.0 );", "float d = m2 / ( pow( nDotH * nDotH * ( m2 - 1.0 ) + 1.0, 2.0 ) );", "float v1i = GGX_SchlickGeometryFactor_V2( m2, nDotL );", "float v1o = GGX_SchlickGeometryFactor_V2( m2, nDotV );", "float vis = v1i * v1o;", "return d * vis;", "}", "float BlinnPhong_Specular( in float shininess, in float dotLN, in float dotNormalHalf, in vec3 eyeVector, in vec3 normal ) {", "float geo = SmithGeometryFactor2( dotLN, eyeVector, normal, shininess );", "return geo * max( pow( dotNormalHalf, shininess ), 0.0 );", "}", "vec3 PSSFitFunction( in float NdotL, in float r ) {", "const vec3 a0 = vec3( 0.0605, 0.2076, 0.2243 );", "const vec3 a1 = vec3( 0.0903, 0.1687, 0.2436 );", "const vec3 a2 = vec3( -0.0210, -0.0942, -0.1116 );", "const vec3 a3 = vec3( 0.6896, 0.6762, 0.6480 );", "const vec3 a4 = vec3( -0.1110, -0.5023, -0.6703 );", "const vec3 a5 = vec3( 0.8177, 0.9119, 0.9209 );", "vec3 t = vec3( NdotL ) * ( a0 * r + a1 ) + ( a2 * r + a3 );", "vec3 fade = saturate( a4 * r + a5 );", "return t * t * t * fade + saturate( NdotL ) * ( 1.0 - fade );", "}", "varying vec3 vViewPosition;", "varying vec3 vNormal;"].join("\n"),
    XG.ShaderChunk.lights_phong_fragment = ["#ifdef DOUBLE_SIDED", "normal *= ( 2.0 * float( gl_FrontFacing ) - 1.0 );", "#endif", "#if defined( USE_NORMALMAP ) || defined( USE_NORMALGLOSSMAP )", "vec4 normalGlossMap = texture2D( normalMap, uvCoord );", "#endif", "#if defined( USE_NORMALMAP ) || defined( USE_NORMALGLOSSMAP )", "normal = perturbNormal2Arb( vViewPosition, normal, normalGlossMap.xyz, uvCoord );", "#elif defined( USE_BUMPMAP )", "normal = perturbNormalArb( vViewPosition, normal, dHdxy_fwd( bumpMap, uvCoord, bumpScale ) );", "#endif", "#ifdef USE_BUMPDETAILMAP", "normal = perturbNormalArb( vViewPosition, normal, dHdxy_fwd( bumpDetailMap, uvCoord * detailRepeatScale.xy, detailRepeatScale.z ) );", "#endif", "#if defined( USE_GLOSSMAP )", "vec4 glossMap = texture2D( glossMap, uvCoord );", "float glossMapValue = exp2( 13.0 * glossMap.x + 1.0 );", "#elif defined( USE_NORMALGLOSSMAP )", "float glossMapValue = exp2( 13.0 * normalGlossMap.a + 1.0 );", "#else", "float glossMapValue = 1.0;", "#endif", "vec3 globalLightFactor = vec3( 0.0 );", "#if MAX_IMAGE_LIGHTS > 0 || defined( USE_HEIGHT_FOG )", "vec4 vertexPositionWS = viewInverseMatrix * vec4( vertexPosition, 1.0 );", "#endif", "float shininess = glossMapValue * specular.a;", "float specularNormalization = shininess * 0.125 + 0.25;", "vec3 specularColor = specular.rgb * specularMapColor;", "const float maxShininess = 8192.0;", "float gloss = clamp( shininess / maxShininess, 0.0, 1.0 );", "float roughness = saturate( sqrt( 8.0 / ( shininess + 7.0 ) ) );", "#if defined( WRAP_AROUND ) && defined( WRAP_AROUND_SKIN )", "float curvature = length( fwidth( vNormal.xyz ) ) / length( fwidth( vertexPosition.xyz ) );", "#endif", "#if MAX_POINT_LIGHTS > 0", "vec3 pointDiffuse  = vec3( 0.0 );", "vec3 pointSpecular = vec3( 0.0 );", "for ( int i = 0; i < MAX_POINT_LIGHTS; i ++ ) {", "vec3 lightPosition = pointLightPositionVS[ i ];", "vec3 lightVector = lightPosition - vViewPosition;", "float lightDistance = length( lightVector );", "float attenuation = 1.0;", "if ( pointLightDistance[ i ] > 0.0 ) {", "float cutoff = 0.3;", "float denom = lightDistance / pointLightDistance[ i ] + 1.0;", "attenuation = 1.0 / ( denom * denom );", "attenuation = ( attenuation - cutoff ) / ( 1.0 - cutoff );", "attenuation = max( attenuation, 0.0 );", "attenuation *= attenuation;", "}", "lightVector = lightVector / lightDistance;", "float dotLNUnclamped = dot( normal, lightVector );", "float dotLN = max( dotLNUnclamped, 0.0 );", "#ifdef WRAP_AROUND", "#ifdef WRAP_AROUND_SKIN", "vec3 pointDiffuseWeight = PSSFitFunction( dot( vNormal, lightVector ), curvature );", "#else", "float pointDiffuseWeightFull = dotLN;", "float pointDiffuseWeightHalf = max( 0.25 * dotLNUnclamped + 0.25, 0.0 );", "vec3 pointDiffuseWeight = mix( vec3( pointDiffuseWeightFull ), vec3( pointDiffuseWeightHalf ), wrapRGB );", "#endif", "#else", "float pointDiffuseWeight = dotLN;", "#endif", "pointDiffuseWeight *= attenuation;", "vec3 diffuseTerm = ( diffuse.rgb * pointLightColor[ i ] ) * pointDiffuseWeight;", "vec3 pointHalfVector = normalize( lightVector + eyeVector );", "float pointDotNormalHalf = max( dot( normal, pointHalfVector ), 0.0 );", "#ifdef PHYSICALLY_BASED_SHADING", "float dotLH = max( dot( lightVector, pointHalfVector ), 0.0 );", "vec3 fresnel = specularColor + ( 1.0 - specularColor ) * pow( 1.0 - dotLH, 5.0 );", "#if defined( BRDF_BLINN_PHONG )", "pointSpecular += attenuation * specularNormalization * BlinnPhong_Specular( shininess, dotLN, pointDotNormalHalf, eyeVector, normal ) * ( fresnel * dotLN ) * pointLightColor[ i ];", "#elif defined( BRDF_GGX )", "pointSpecular += attenuation * GGX_Specular( roughness, normal, pointHalfVector, eyeVector, lightVector ) * ( fresnel * dotLN ) * pointLightColor[ i ];", "#endif", "#else", "float pointSpecularWeight = max( pow( pointDotNormalHalf, shininess ), 0.0 );", "pointSpecular += attenuation * ( pointSpecularWeight * dotLN ) * ( specularColor * pointLightColor[ i ] );", "#endif", "#ifdef PHYSICALLY_BASED_SHADING", "pointDiffuse  += ( 1.0 - fresnel ) * diffuseTerm;", "#else", "pointDiffuse  += diffuseTerm;", "#endif", "globalLightFactor += pointLightColor[ i ] * attenuation;", "}", "#endif", "#if MAX_SPHERE_LIGHTS > 0", "vec3 sphereDiffuse  = vec3( 0.0 );", "vec3 sphereSpecular = vec3( 0.0 );", "for ( int i = 0; i < MAX_SPHERE_LIGHTS; i ++ ) {", "vec3 lightPosition = sphereLightPositionVS[ i ];", "vec3 lightVectorFull = lightPosition - vViewPosition;", "float lightDistance = length( lightVectorFull );", "float attenuation = 1.0;", "float maxDistance = sphereLightPars[ i ].x;", "float lightRadius = sphereLightPars[ i ].y;", "if ( maxDistance > 0.0 ) {", "float cutoff = 0.3;", "float denom = lightDistance / maxDistance + 1.0;", "attenuation = 1.0 / ( denom * denom );", "attenuation = ( attenuation - cutoff ) / ( 1.0 - cutoff );", "attenuation = max( attenuation, 0.0 );", "attenuation *= attenuation;", "}", "vec3 lightVector = lightVectorFull / lightDistance;", "float dotLNUnclamped = dot( normal, lightVector );", "float dotLN = max( dotLNUnclamped, 0.0 );", "#ifdef WRAP_AROUND", "#ifdef WRAP_AROUND_SKIN", "vec3 sphereDiffuseWeight = PSSFitFunction( dot( vNormal, lightVector ), curvature );", "#else", "float sphereDiffuseWeightFull = dotLN;", "float sphereDiffuseWeightHalf = max( 0.25 * dotLNUnclamped + 0.25, 0.0 );", "vec3 sphereDiffuseWeight = mix( vec3( sphereDiffuseWeightFull ), vec3( sphereDiffuseWeightHalf ), wrapRGB );", "#endif", "#else", "float sphereDiffuseWeight = dotLN;", "#endif", "sphereDiffuseWeight *= attenuation;", "vec3 diffuseTerm = ( diffuse.rgb * sphereLightColor[ i ] ) * sphereDiffuseWeight;", "vec3 specularTerm;", "vec3 reflectVS1 = reflect( eyeVector, normal );", "vec3 centerToRay = lightVectorFull - dot( lightVectorFull, reflectVS1 ) * reflectVS1;", "vec3 closestPoint = lightVectorFull - centerToRay * saturate( lightRadius / length( centerToRay ) );", "lightVector = normalize( closestPoint );", "dotLN = max( dot( lightVector, normal ), 0.0 );", "float alpha = roughness * roughness;", "float alphaPrime = saturate( alpha + 0.5 * saturate( lightRadius / lightDistance ) );", "float sphereNormalization = alpha / alphaPrime;", "sphereNormalization *= sphereNormalization;", "vec3 sphereHalfVector = normalize( lightVector + eyeVector );", "float sphereDotNormalHalf = max( dot( normal, sphereHalfVector ), 0.0 );", "#ifdef PHYSICALLY_BASED_SHADING", "float dotLH = max( dot( lightVector, sphereHalfVector ), 0.0 );", "vec3 fresnel = specularColor + ( 1.0 - specularColor ) * pow( 1.0 - dotLH, 5.0 );", "#if defined( BRDF_BLINN_PHONG )", "specularTerm = sphereNormalization * attenuation * BlinnPhong_Specular( shininess, dotLN, sphereDotNormalHalf, eyeVector, normal ) * ( fresnel * dotLN ) * sphereLightColor[ i ];", "#elif defined( BRDF_GGX )", "specularTerm = sphereNormalization * attenuation * GGX_Specular( roughness, normal, sphereHalfVector, eyeVector, lightVector ) * ( fresnel * dotLN ) * sphereLightColor[ i ];", "#endif", "#else", "float sphereSpecularWeight = max( pow( sphereDotNormalHalf, shininess ), 0.0 );", "specularTerm = attenuation * ( sphereSpecularWeight * dotLN ) * ( specularColor * sphereLightColor[ i ] );", "#endif", "#ifdef USE_SHADOWMAP", "int shadowIndex = int( sphereLightPars[ i ].z );", "if ( ( i + SPHERE_INDEX_OFFSET ) == shadowIndex ) {", "diffuseTerm  *= occlusion[ i ];", "specularTerm *= occlusion[ i ];", "}", "#endif", "sphereSpecular += specularTerm;", "#ifdef PHYSICALLY_BASED_SHADING", "sphereDiffuse  += ( 1.0 - fresnel ) * diffuseTerm;", "#else", "sphereDiffuse  += diffuseTerm;", "#endif", "globalLightFactor += sphereLightColor[ i ] * attenuation;", "}", "#endif", "#if MAX_TUBE_LIGHTS > 0", "vec3 tubeDiffuse  = vec3( 0.0 );", "vec3 tubeSpecular = vec3( 0.0 );", "for ( int i = 0; i < MAX_TUBE_LIGHTS; i ++ ) {", "vec3 lightPosition0 = tubeLightPosition0VS[ i ];", "vec3 lightPosition1 = tubeLightPosition1VS[ i ];", "float attenuation = 1.0;", "float maxDistance = tubeLightPars[ i ].x;", "float lightRadius = tubeLightPars[ i ].y;", "vec3 lightVector0 = lightPosition0 - vertexPosition;", "vec3 lightVector1 = lightPosition1 - vertexPosition;", "float length0 = length( lightVector0 );", "float length1 = length( lightVector1 );", "float a = saturate( 0.5 * ( dot( normal, lightVector0 ) / length0 + dot( normal, lightVector1 ) / length1 ) );", "float b = ( length0 * length1 + dot( lightVector0, lightVector1 ) ) * 0.5 + 1.0;", "float dotLN = a;", "vec3 tubeDiffuseWeight = vec3( dotLN );", "vec3 diffuseTerm = ( diffuse.rgb * tubeLightColor[ i ] ) * tubeDiffuseWeight;", "vec3 reflectVS1 = reflect( eyeVector, normal );", "vec3 lightVectorD = lightVector1 - lightVector0;", "float lengthD = length( lightVectorD );", "float dotRD = dot( reflectVS1, lightVectorD );", "float ta = dot( reflectVS1, lightVector0 ) * dotRD - dot( lightVector0, lightVectorD );", "float tb = lengthD * lengthD - dotRD * dotRD;", "float t = ta / tb;", "vec3 closestPoint = lightVector0 + saturate( t ) * lightVectorD;", "vec3 lightVectorClosest = closestPoint;", "vec3 centerToRay = lightVectorClosest - dot( lightVectorClosest, reflectVS1 ) * reflectVS1;", "closestPoint = lightVectorClosest - centerToRay * saturate( lightRadius / length( centerToRay ) );", "vec3 lightVector = normalize( closestPoint );", "vec3 lightVectorFull = ( lightPosition0 + lightPosition1 ) * 0.5 - vertexPosition.xyz;", "float distance = length( lightVectorFull );", "float alpha = roughness * roughness;", "float alphaPrime = saturate( alpha + 0.5 * saturate( lightRadius / distance ) );", "float sphereNormalization = alpha / alphaPrime;", "sphereNormalization *= sphereNormalization;", "float alphaPrimeLine = saturate( alpha + 0.5 * saturate( lengthD / distance ) );", "float lineNormalization = alpha / alphaPrimeLine;", "float tubeNormalization = sphereNormalization * lineNormalization;", "if ( maxDistance > 0.0 ) {", "attenuation = 1.0 / b;", "}", "vec3 sphereHalfVector = normalize( lightVector + eyeVector );", "float sphereDotNormalHalf = max( dot( normal, sphereHalfVector ), 0.0 );", "#ifdef PHYSICALLY_BASED_SHADING", "float dotLH = max( dot( lightVector, sphereHalfVector ), 0.0 );", "vec3 fresnel = specularColor + ( 1.0 - specularColor ) * pow( 1.0 - dotLH, 5.0 );", "#if defined( BRDF_BLINN_PHONG )", "tubeSpecular += tubeNormalization * attenuation * BlinnPhong_Specular( shininess, dotLN, sphereDotNormalHalf, eyeVector, normal ) * ( fresnel * dotLN ) * tubeLightColor[ i ];", "#elif defined( BRDF_GGX )", "tubeSpecular += tubeNormalization * attenuation * GGX_Specular( roughness, normal, sphereHalfVector, eyeVector, lightVector ) * ( fresnel * dotLN ) * tubeLightColor[ i ];", "#endif", "#else", "float sphereSpecularWeight = max( pow( sphereDotNormalHalf, shininess ), 0.0 );", "sphereSpecular += attenuation * ( sphereSpecularWeight * dotLN ) * ( specularColor * sphereLightColor[ i ] );", "#endif", "#ifdef PHYSICALLY_BASED_SHADING", "tubeDiffuse  += ( 1.0 - fresnel ) * diffuseTerm * attenuation;", "#else", "tubeDiffuse  += diffuseTerm * attenuation;", "#endif", "globalLightFactor += tubeLightColor[ i ] * attenuation;", "}", "#endif", "#if MAX_SPOT_LIGHTS > 0", "vec3 spotDiffuse  = vec3( 0.0 );", "vec3 spotSpecular = vec3( 0.0 );", "for ( int i = 0; i < MAX_SPOT_LIGHTS; i ++ ) {", "vec3 lightPosition = spotLightPositionVS[ i ];", "vec3 lightVector = lightPosition - vViewPosition;", "float lightDistance = length( lightVector );", "float spotLightAngleCos = spotLightPars[ i ].x;", "float spotLightExponent = spotLightPars[ i ].y;", "float spotLightDistance = spotLightPars[ i ].z;", "float attenuation = 1.0;", "if ( spotLightDistance > 0.0 )", "attenuation = 1.0 - min( lightDistance / spotLightDistance, 1.0 );", "lightVector = lightVector / lightDistance;", "float rho = dot( spotLightDirectionVS[ i ], lightVector );", "if ( rho > spotLightAngleCos ) {;", "float theta = spotLightAngleCos + 0.0001;", "float phi = spotLightAngleCos + 0.05;", "const float falloff = 4.0;", "float spotEffect = 0.0;", "if ( rho >= phi ) {", "spotEffect = 1.0;", "} else if ( rho <= theta ) {", "spotEffect = 0.0;", "} else { ", "spotEffect = pow( ( rho - theta ) / ( phi - theta ), falloff );", "}", "attenuation *= spotEffect;", "float dotLNUnclamped = dot( normal, lightVector );", "float dotLN = max( dotLNUnclamped, 0.0 );", "#ifdef WRAP_AROUND", "#ifdef WRAP_AROUND_SKIN", "vec3 spotDiffuseWeight = PSSFitFunction( dot( vNormal, lightVector ), curvature );", "#else", "float spotDiffuseWeightFull = dotLN;", "float spotDiffuseWeightHalf = max( 0.25 * dotLNUnclamped + 0.25, 0.0 );", "vec3 spotDiffuseWeight = mix( vec3( spotDiffuseWeightFull ), vec3( spotDiffuseWeightHalf ), wrapRGB );", "#endif", "#else", "float spotDiffuseWeight = dotLN;", "#endif", "spotDiffuseWeight *= attenuation;", "vec3 diffuseTerm = spotDiffuseWeight * ( diffuse.rgb * spotLightColor[ i ] );", "vec3 spotHalfVector = normalize( lightVector + eyeVector );", "float spotDotNormalHalf = max( dot( normal, spotHalfVector ), 0.0 );", "#ifdef PHYSICALLY_BASED_SHADING", "float dotLH = max( dot( lightVector, spotHalfVector ), 0.0 );", "vec3 fresnel = specularColor + ( 1.0 - specularColor ) * pow( 1.0 - dotLH, 5.0 );", "#if defined( BRDF_BLINN_PHONG )", "vec3 specularTerm = attenuation * specularNormalization * BlinnPhong_Specular( shininess, dotLN, spotDotNormalHalf, eyeVector, normal ) * ( fresnel * dotLN ) * spotLightColor[ i ];", "#elif defined( BRDF_GGX )", "vec3 specularTerm = attenuation * GGX_Specular( roughness, normal, spotHalfVector, eyeVector, lightVector ) * ( fresnel * dotLN ) * spotLightColor[ i ];", "#endif", "#else", "float spotSpecularWeight = max( pow( spotDotNormalHalf, shininess ), 0.0 );", "vec3 specularTerm = attenuation * ( spotSpecularWeight * dotLN ) * ( specularColor * spotLightColor[ i ] );", "#endif", "#ifdef USE_SHADOWMAP", "int shadowIndex = int( spotLightPars[ i ].w );", "if ( ( i + SPOT_INDEX_OFFSET ) == shadowIndex ) {", "diffuseTerm  *= occlusion[ i ];", "specularTerm *= occlusion[ i ];", "}", "#endif", "#ifdef PHYSICALLY_BASED_SHADING", "spotDiffuse  += ( 1.0 - fresnel ) * diffuseTerm;", "#else", "spotDiffuse  += diffuseTerm;", "#endif", "spotSpecular += specularTerm;", "globalLightFactor += spotLightColor[ i ] * attenuation;", "}", "}", "#endif", "#if MAX_DIR_LIGHTS > 0", "vec3 dirDiffuse  = vec3( 0.0 );", "vec3 dirSpecular = vec3( 0.0 );", "for( int i = 0; i < MAX_DIR_LIGHTS; i ++ ) {", "vec3 lightDirection = directionalLightDirectionVS[ i ];", "vec3 lightVector = normalize( lightDirection );", "float dotLNUnclamped = dot( normal, lightVector );", "float dotLN = max( dotLNUnclamped, 0.0 );", "#ifdef WRAP_AROUND", "#ifdef WRAP_AROUND_SKIN", "vec3 dirDiffuseWeight = PSSFitFunction( dot( vNormal, lightVector ), curvature );", "#else", "float dirDiffuseWeightFull = dotLN;", "float dirDiffuseWeightHalf = max( 0.25 * dotLNUnclamped + 0.25, 0.0 );", "vec3 dirDiffuseWeight = mix( vec3( dirDiffuseWeightFull ), vec3( dirDiffuseWeightHalf ), wrapRGB );", "#endif", "#else", "float dirDiffuseWeight = dotLN;", "#endif", "vec3 diffuseTerm = diffuse.rgb * directionalLightColor[ i ] * dirDiffuseWeight;", "vec3 dirHalfVector = normalize( lightVector + eyeVector );", "float dirDotNormalHalf = max( dot( normal, dirHalfVector ), 0.0 );", "#ifdef PHYSICALLY_BASED_SHADING", "float dotLH = max( dot( lightVector, dirHalfVector ), 0.0 );", "vec3 fresnel = specularColor + ( 1.0 - specularColor ) * pow( 1.0 - dotLH, 5.0 );", "#if defined( BRDF_BLINN_PHONG )", "vec3 specularTerm = specularNormalization * BlinnPhong_Specular( shininess, dotLN, dirDotNormalHalf, eyeVector, normal ) * ( fresnel * dotLN ) * directionalLightColor[ i ];", "#elif defined( BRDF_GGX )", "vec3 specularTerm = GGX_Specular( roughness, normal, dirHalfVector, eyeVector, lightVector ) * ( fresnel * dotLN ) * directionalLightColor[ i ];", "#endif", "#else", "float dirSpecularWeight = max( pow( dirDotNormalHalf, shininess ), 0.0 );", "vec3 specularTerm = ( dirSpecularWeight * dotLN ) * ( specularColor * directionalLightColor[ i ] );", "#endif", "#ifdef USE_SHADOWMAP", "int shadowIndex = directionalLightPars[ i ];", "if ( ( i + DIR_INDEX_OFFSET ) == shadowIndex ) {", "diffuseTerm  *= occlusion[ i ];", "specularTerm *= occlusion[ i ];", "}", "#endif", "#ifdef PHYSICALLY_BASED_SHADING", "dirDiffuse  += ( 1.0 - fresnel ) * diffuseTerm;", "#else", "dirDiffuse  += diffuseTerm;", "#endif", "dirSpecular += specularTerm;", "globalLightFactor += directionalLightColor[ i ];", "}", "#endif", "#if MAX_HEMI_LIGHTS > 0", "vec3 hemiDiffuse  = vec3( 0.0 );", "vec3 hemiSpecular = vec3( 0.0 );", "for( int i = 0; i < MAX_HEMI_LIGHTS; i ++ ) {", "vec3 lightDirection = hemisphereLightDirectionVS[ i ];", "vec3 lightVector = normalize( lightDirection.xyz );", "vec3 halfVector = normalize( lightVector + eyeVector );", "vec3 fresnelHemi = EnvironmentBRDF( gloss, dot( eyeVector, halfVector ), specularColor );", "float dotProductHemi = dot( normal, lightVector );", "float hemiDiffuseWeight = clamp( 0.5 * dotProductHemi + 0.5, 0.0, 1.0 );", "vec3 diffuseHemi = ( 1.0 - fresnelHemi ) * mix( hemisphereLightGroundColor[ i ], hemisphereLightSkyColor[ i ], hemiDiffuseWeight );", "vec3 R = reflect( -eyeVector, normal );", "R = normalize( R );", "float hemiSpecularWeight = clamp( dot( R, lightVector ) * 0.5 + 0.5, 0.0, 1.0 );", "vec3 specularHemi = fresnelHemi * mix( hemisphereLightGroundColor[ i ], hemisphereLightSkyColor[ i ], hemiSpecularWeight );", "hemiDiffuse += diffuse.rgb * diffuseHemi;", "hemiSpecular += specularHemi;", "globalLightFactor += hemisphereLightSkyColor[ i ];", "}", "#endif", "#if MAX_AREA_LIGHTS > 0", "vec3 areaDiffuse  = vec3( 0.0 );", "vec3 areaSpecular = vec3( 0.0 );", "for( int i = 0; i < MAX_AREA_LIGHTS; i ++ ) {", "float w = areaLightPars[ i ].x;", "float h = areaLightPars[ i ].y;", "vec3 proj = projectOnPlane( vertexPosition, areaLightPosition[ i ], areaLightNormal[ i ] );", "vec3 dir = proj - areaLightPosition[ i ];", "vec2 diagonal = vec2( dot( dir, areaLightRight[ i ] ), dot( dir, areaLightUp[ i ] ) );", "vec2 nearest2D = vec2( clamp( diagonal.x, -w, w ), clamp( diagonal.y, -h, h ) );", "vec3 nearestPointInside = areaLightPosition[ i ] + ( areaLightRight[ i ] * nearest2D.x + areaLightUp[ i ] * nearest2D.y );", "vec3 lightDir = normalize( nearestPointInside - vertexPosition );", "float NdotL = max( dot( areaLightNormal[ i ], -lightDir ), 0.0 );", "float NdotL2 = max( dot( normal, lightDir ), 0.0 );", "float dotLN = sqrt( NdotL * NdotL2 );", "vec3 areaDiffuseWeight = vec3( dotLN );", "#ifdef WRAP_AROUND", "if ( NdotL > 0.0 ) {", "#ifdef WRAP_AROUND_SKIN", "areaDiffuseWeight = PSSFitFunction( sqrt( NdotL * dot( vNormal, lightDir ) ), curvature );", "#else", "float dotLNHalf = max( 0.25 * dotLN + 0.25, 0.0 );", "areaDiffuseWeight = mix( areaDiffuseWeight, vec3( dotLNHalf ), wrapRGB );", "#endif", "}", "#endif", "float dist = distance( vertexPosition, nearestPointInside );", "float attenuation = calculateAttenuation( dist, areaLightAttenuation[ i ].x, areaLightAttenuation[ i ].y, areaLightAttenuation[ i ].z );", "areaDiffuseWeight *= attenuation;", "vec3 areaDiffuseTerm = areaDiffuseWeight * ( diffuse.rgb * areaLightColor[ i ] );", "#ifdef AREA_TEXTURE", "if ( areaLightPars[ i ].z > 0.0 ) {", "float d = distance( vertexPosition, nearestPointInside );", "vec2 co = ( diagonal.xy + vec2( w, h ) ) / ( 2.0 * vec2( w, h ) );", "co.y = 1.0 - co.y;", "vec3 ve = vertexPosition - areaLightPosition[ i ];", "vec4 diff = vec4( 0.0 );", "if ( dot( ve, areaLightNormal[ i ] ) < 0.0 ) {", "diff = vec4( 0.0 );", "} else {", "float lod = max( pow( d, 0.1 ), 0.0 ) * 5.0;", "vec4 t00 = texture2D( areaLightTexture[ i ], co, lod );", "vec4 t01 = texture2D( areaLightTexture[ i ], co, lod + 1.0 );", "diff = mix( t00, t01, 0.5 );", "}", "areaDiffuseTerm *= diff.xyz;", "}", "#endif", "vec3 areaSpecularTerm = vec3( 0.0 );", "vec3 fresnel = vec3( 0.0 );", "vec3 R = reflect( eyeVector, normal );", "vec3 E = linePlaneIntersect( vertexPosition, R, areaLightPosition[ i ], areaLightNormal[ i ] );", "float specAngle = dot( R, areaLightNormal[ i ] );", "if ( dot( vertexPosition - areaLightPosition[ i ], areaLightNormal[ i ] ) >= 0.0 && specAngle > 0.0 ) {", "vec3 dirSpec = E - areaLightPosition[ i ];", "vec2 dirSpec2D = vec2( dot( dirSpec, areaLightRight[ i ] ), dot( dirSpec, areaLightUp[ i ] ) );", "vec2 nearestSpec2D = vec2( clamp( dirSpec2D.x, -w, w ), clamp( dirSpec2D.y, -h, h ) );", "vec3 nearestPointInsideSpec = areaLightPosition[ i ] + ( areaLightRight[ i ] * nearestSpec2D.x + areaLightUp[ i ] * nearestSpec2D.y );", "vec3 lightDirSpec = normalize( nearestPointInsideSpec - vertexPosition );", "vec3 halfVectorSpec = normalize( lightDirSpec + eyeVector );", "float dotNormalHalf = max( dot( normal, halfVectorSpec ), 0.0 );", "float dotLH = max( dot( lightDirSpec, halfVectorSpec ), 0.0 );", "fresnel = specularColor + ( 1.0 - specularColor ) * pow( 1.0 - dotLH, 5.0 );", "#if defined( BRDF_BLINN_PHONG )", "areaSpecularTerm = specularNormalization * BlinnPhong_Specular( shininess, dotLN, dotNormalHalf, eyeVector, normal ) * ( fresnel * areaDiffuseWeight ) * specAngle * areaLightColor[ i ];", "#elif defined( BRDF_GGX )", "areaSpecularTerm = GGX_Specular( roughness, normal, halfVectorSpec, eyeVector, lightDirSpec ) * ( fresnel * areaDiffuseWeight ) * specAngle * areaLightColor[ i ];", "#endif", "#ifdef AREA_TEXTURE", "if ( areaLightPars[ i ].z > 0.0 ) {", "float areaHard = 16.0;", "float areaGloss = 16.0;", "vec3 specPlane = areaLightPosition[ i ] + ( areaLightRight[ i ] * dirSpec2D.x + areaLightUp[ i ] * dirSpec2D.y );", "float dist = max( distance( vertexPosition, specPlane ), 0.0 );", "float d = ( ( 1.0 / areaHard ) / 2.0 ) * ( dist / areaGloss );", "w = max( w, 0.0 );", "h = max( h, 0.0 );", "vec2 co = dirSpec2D / ( d + 1.0 );", "co /= 2.0 * vec2( w, h );", "co = co + vec2( 0.5 );", "co.y = 1.0 - co.y;", "float lod = ( 2.0 / areaHard * max( dist, 0.0 ) );", "vec4 t00 = texture2D( areaLightTexture[ i ], co, lod );", "vec4 t01 = texture2D( areaLightTexture[ i ], co, lod + 1.0 );", "vec4 spec = mix( t00, t01, 0.5 );", "areaSpecularTerm *= spec.xyz;", "}", "#endif", "}", "#ifdef USE_SHADOWMAP", "int shadowIndex = int( areaLightPars[ i ].w );", "if ( ( i + AREA_INDEX_OFFSET ) == shadowIndex ) {", "areaDiffuseTerm  *= occlusion[ i ];", "areaSpecularTerm *= occlusion[ i ];", "}", "#endif", "areaDiffuse  += ( 1.0 - fresnel * specAngle ) * areaDiffuseTerm;", "areaSpecular += areaSpecularTerm;", "globalLightFactor += areaLightColor[ i ] * attenuation;", "}", "#endif", "#if MAX_IMAGE_LIGHTS > 0", "vec3 imageDiffuse  = vec3( 0.0 );", "vec3 imageSpecular = vec3( 0.0 );", "vec3 reflectVS = reflect( -eyeVector, normal );", "vec4 reflectWS = viewInverseMatrix * vec4( reflectVS, 0.0 );", "vec3 fresnelEnv = EnvironmentBRDF( gloss, dot( eyeVector, normal ), specularColor );", "for( int i = 0; i < MAX_IMAGE_LIGHTS; i ++ ) {", "float maxMipSpecular = imageLightPars[ i ].x;", "float lightIntensity = imageLightPars[ i ].y;", "float lightLocal 	  = imageLightPars[ i ].z;", "float localFade = 1.0;", "if ( lightLocal > 0.0 ) {", "vec3 lightPositionWS = imageLightPositionWS[ i ];", "vec3 lightSize = imageLightSize[ i ];", "vec3 BoxMin = lightPositionWS - lightSize;", "vec3 BoxMax = lightPositionWS + lightSize;", "vec3 FirstPlaneIntersect = ( BoxMax - vertexPositionWS.xyz ) / reflectWS.xyz;", "vec3 SecondPlaneIntersect = ( BoxMin - vertexPositionWS.xyz ) / reflectWS.xyz;", "vec3 FurthestPlane = max( FirstPlaneIntersect, SecondPlaneIntersect );", "float Distance = min( min( FurthestPlane.x, FurthestPlane.y ), FurthestPlane.z );", "vec3 IntersectPositionWS = vertexPositionWS.xyz + reflectWS.xyz * Distance;", "reflectWS.xyz = IntersectPositionWS - lightPositionWS;", "vec3 lightVectorWS = abs( lightPositionWS.xyz - vertexPositionWS.xyz );", "if ( lightVectorWS.x > lightSize.x || lightVectorWS.y > lightSize.y || lightVectorWS.z > lightSize.z ) {", "localFade = 0.0;", "} else {", "vec3 normLength = lightVectorWS / lightSize;", "float maxLength = max( normLength.x, max( normLength.y, normLength.z ) );", "localFade = max( 1.0 - maxLength, 0.0 );", "}", "}", "vec3 cubeCoord = reflectWS.xyz;", "float maxMipLevel = maxMipSpecular - 2.0;", "#ifdef SUPPORTS_TEXTURE_LOD", "float mipLod = max( ( maxMipLevel * ( 1.0 - gloss ) ), 1.5 );", "vec3 cubeColorSpecular = textureCubeLodEXT( imageLightTextureSpecular[ i ], cubeCoord, mipLod ).rgb;", "#ifdef GAMMA_INPUT", "cubeColorSpecular *= cubeColorSpecular;", "#endif", "#else", "const float mipUnit = 255.0 / 16.0;", "float mipLevelMinification = mipUnit * textureCube( imageLightTextureMip[ i ], cubeCoord ).a;", "float mipLevelMagnification = mipUnit * textureCube( imageLightTextureMip[ i ], cubeCoord, maxMipSpecular - 1.0 ).a;", "float mipLevel;", "if ( mipLevelMinification == 0.0 ) {", "mipLevel = mipLevelMagnification - ( maxMipSpecular - 1.0 );", "} else {", "mipLevel = mipLevelMinification;", "}", "float mipBias = max( ( maxMipLevel * ( 1.0 - gloss ) ) - mipLevel, 0.0 );", "vec3 cubeColorSpecular = textureCube( imageLightTextureSpecular[ i ], cubeCoord, mipBias ).rgb;", "#ifdef GAMMA_INPUT", "cubeColorSpecular *= cubeColorSpecular;", "#endif", "#endif", "vec4 normalWS = viewInverseMatrix * vec4( normal, 0.0 );", "vec3 cubeColorDiffuse = textureCube( imageLightTextureDiffuse[ i ], normalWS.xyz ).rgb;", "#ifdef GAMMA_INPUT", "cubeColorDiffuse *= cubeColorDiffuse;", "#endif", "imageSpecular += localFade * lightIntensity * cubeColorSpecular * fresnelEnv;", "imageDiffuse += localFade * lightIntensity * cubeColorDiffuse * ( 1.0 - fresnelEnv ) * diffuse.rgb;", "globalLightFactor += cubeColorDiffuse[ i ] * lightIntensity;", "}", "#endif", "vec3 totalDiffuse = vec3( 0.0 );", "vec3 totalSpecular = vec3( 0.0 );", "#if MAX_DIR_LIGHTS > 0", "totalDiffuse += dirDiffuse;", "totalSpecular += dirSpecular;", "#endif", "#if MAX_HEMI_LIGHTS > 0", "totalDiffuse += hemiDiffuse * lightMapIntensity;", "totalSpecular += hemiSpecular * lightMapIntensity;", "#endif", "#if MAX_POINT_LIGHTS > 0", "totalDiffuse += pointDiffuse;", "totalSpecular += pointSpecular;", "#endif", "#if MAX_SPHERE_LIGHTS > 0", "totalDiffuse += sphereDiffuse;", "totalSpecular += sphereSpecular;", "#endif", "#if MAX_TUBE_LIGHTS > 0", "totalDiffuse += tubeDiffuse;", "totalSpecular += tubeSpecular;", "#endif", "#if MAX_SPOT_LIGHTS > 0", "totalDiffuse += spotDiffuse;", "totalSpecular += spotSpecular;", "#endif", "#if MAX_AREA_LIGHTS > 0", "totalDiffuse += areaDiffuse;", "totalSpecular += areaSpecular;", "#endif", "#if MAX_IMAGE_LIGHTS > 0", "totalDiffuse += imageDiffuse * lightMapIntensity;", "totalSpecular += imageSpecular * lightMapIntensity;", "#endif", "totalDiffuse *= gl_FragColor.a;", "#ifdef METAL", "gl_FragColor.xyz = gl_FragColor.xyz * ( totalDiffuse + totalSpecular );", "#else", "gl_FragColor.xyz = gl_FragColor.xyz * ( totalDiffuse ) + totalSpecular;", "#endif"].join("\n"),
    XG.ShaderChunk.shadowmap_pars_fragment = ["#ifdef USE_SHADOWMAP", "uniform sampler2D shadowMap[ MAX_SHADOWS ];", "uniform vec4 shadowMapPars[ MAX_SHADOWS ];", "varying vec4 vShadowCoord[ MAX_SHADOWS ];", "#ifdef DEPTH_TEXTURES", "float unpackDepth( const in vec4 depth ) {", "return depth.x;", "}", "#else", "float unpackDepth( const in vec4 rgba_depth ) {", "const vec4 bit_shift = vec4( 1.0 / 16777216.0, 1.0 / 65536.0, 1.0 / 256.0, 1.0 );", "float depth = dot( rgba_depth, bit_shift );", "return depth;", "}", "#endif", "float sampleShadowPCFSoft( sampler2D shadowMap, vec2 shadowMapSize, vec2 shadowCoord, float vertexDepth ) {", "float shadowDepth;", "float shadow = 0.0;", "float xPixelOffset = 1.0 / shadowMapSize.x;", "float yPixelOffset = 1.0 / shadowMapSize.y;", "float dx0 = -1.0 * xPixelOffset;", "float dy0 = -1.0 * yPixelOffset;", "float dx1 = 1.0 * xPixelOffset;", "float dy1 = 1.0 * yPixelOffset;", "mat3 shadowKernel;", "shadowDepth = unpackDepth( texture2D( shadowMap, shadowCoord + vec2( dx0, dy0 ) ) );", "shadowKernel[0][0] = float( vertexDepth > shadowDepth );", "shadowDepth = unpackDepth( texture2D( shadowMap, shadowCoord + vec2( dx0, 0.0 ) ) );", "shadowKernel[0][1] = float( vertexDepth > shadowDepth );", "shadowDepth = unpackDepth( texture2D( shadowMap, shadowCoord + vec2( dx0, dy1 ) ) );", "shadowKernel[0][2] = float( vertexDepth > shadowDepth );", "shadowDepth = unpackDepth( texture2D( shadowMap, shadowCoord + vec2( 0.0, dy0 ) ) );", "shadowKernel[1][0] = float( vertexDepth > shadowDepth );", "shadowDepth = unpackDepth( texture2D( shadowMap, shadowCoord ) );", "shadowKernel[1][1] = float( vertexDepth > shadowDepth );", "shadowDepth = unpackDepth( texture2D( shadowMap, shadowCoord + vec2( 0.0, dy1 ) ) );", "shadowKernel[1][2] = float( vertexDepth > shadowDepth );", "shadowDepth = unpackDepth( texture2D( shadowMap, shadowCoord + vec2( dx1, dy0 ) ) );", "shadowKernel[2][0] = float( vertexDepth > shadowDepth );", "shadowDepth = unpackDepth( texture2D( shadowMap, shadowCoord + vec2( dx1, 0.0 ) ) );", "shadowKernel[2][1] = float( vertexDepth > shadowDepth );", "shadowDepth = unpackDepth( texture2D( shadowMap, shadowCoord + vec2( dx1, dy1 ) ) );", "shadowKernel[2][2] = float( vertexDepth > shadowDepth );", "shadowKernel *= 0.25;", "vec2 fractionalCoord = 1.0 - fract( shadowCoord * shadowMapSize );", "shadowKernel[0] = mix( shadowKernel[1], shadowKernel[0], fractionalCoord.x );", "shadowKernel[1] = mix( shadowKernel[2], shadowKernel[1], fractionalCoord.x );", "vec4 shadowValues;", "shadowValues.x = mix( shadowKernel[0][1], shadowKernel[0][0], fractionalCoord.y );", "shadowValues.y = mix( shadowKernel[0][2], shadowKernel[0][1], fractionalCoord.y );", "shadowValues.z = mix( shadowKernel[1][1], shadowKernel[1][0], fractionalCoord.y );", "shadowValues.w = mix( shadowKernel[1][2], shadowKernel[1][1], fractionalCoord.y );", "float shadowValue = dot( shadowValues, vec4( 1.0 ) );", "return shadowValue;", "}", "#endif"].join("\n"),
    XG.ShaderChunk.shadowmap_fragment = ["#ifdef USE_SHADOWMAP", "float occlusion[ MAX_SHADOWS ];", "#ifdef SHADOWMAP_DEBUG", "vec3 frustumColors[4];", "frustumColors[0] = vec3( 1.0, 0.5, 0.0 );", "frustumColors[1] = vec3( 0.0, 1.0, 0.8 );", "frustumColors[2] = vec3( 0.0, 0.5, 1.0 );", "frustumColors[3] = vec3( 1.0, 0.5, 1.0 );", "#endif", "#ifdef SHADOWMAP_CASCADE", "int inFrustumCount = 0;", "float combinedOcclusion = 1.0;", "#endif", "float shadowDepth;", "vec3 shadowColor = vec3( 1.0 );", "for( int i = 0; i < MAX_SHADOWS; i ++ ) {", "occlusion[ i ] = 1.0;", "vec3 shadowCoord = vShadowCoord[ i ].xyz / vShadowCoord[ i ].w;", "vec2 shadowMapSize = shadowMapPars[ i ].xy;", "float shadowDarkness = shadowMapPars[ i ].z;", "float shadowBias = shadowMapPars[ i ].w;", "float vertexDepth = shadowCoord.z;", "bvec4 inFrustumVec = bvec4 ( shadowCoord.x >= 0.0, shadowCoord.x <= 1.0, shadowCoord.y >= 0.0, shadowCoord.y <= 1.0 );", "bool inFrustum = all( inFrustumVec );", "#ifdef SHADOWMAP_CASCADE", "inFrustumCount += int( inFrustum );", "bvec3 frustumTestVec = bvec3( inFrustum, inFrustumCount == 1, vertexDepth <= 1.0 );", "#else", "bvec2 frustumTestVec = bvec2( inFrustum, vertexDepth <= 1.0 );", "#endif", "bool frustumTest = all( frustumTestVec );", "if ( frustumTest ) {", "shadowCoord.z += shadowBias;", "#if defined( SHADOWMAP_TYPE_PCF )", "float shadowValue = 0.0;", "const float shadowDelta = 1.0 / 9.0;", "float xPixelOffset = 1.0 / shadowMapPars[ i ].x;", "float yPixelOffset = 1.0 / shadowMapPars[ i ].y;", "float dx0 = -1.25 * xPixelOffset;", "float dy0 = -1.25 * yPixelOffset;", "float dx1 = 1.25 * xPixelOffset;", "float dy1 = 1.25 * yPixelOffset;", "shadowDepth = unpackDepth( texture2D( shadowMap[ i ], shadowCoord.xy + vec2( dx0, dy0 ) ) );", "shadowValue += shadowDelta * float( vertexDepth > shadowDepth );", "shadowDepth = unpackDepth( texture2D( shadowMap[ i ], shadowCoord.xy + vec2( 0.0, dy0 ) ) );", "shadowValue += shadowDelta * float( vertexDepth > shadowDepth );", "shadowDepth = unpackDepth( texture2D( shadowMap[ i ], shadowCoord.xy + vec2( dx1, dy0 ) ) );", "shadowValue += shadowDelta * float( vertexDepth > shadowDepth );", "shadowDepth = unpackDepth( texture2D( shadowMap[ i ], shadowCoord.xy + vec2( dx0, 0.0 ) ) );", "shadowValue += shadowDelta * float( vertexDepth > shadowDepth );", "shadowDepth = unpackDepth( texture2D( shadowMap[ i ], shadowCoord.xy ) );", "shadowValue += shadowDelta * float( vertexDepth > shadowDepth );", "shadowDepth = unpackDepth( texture2D( shadowMap[ i ], shadowCoord.xy + vec2( dx1, 0.0 ) ) );", "shadowValue += shadowDelta * float( vertexDepth > shadowDepth );", "shadowDepth = unpackDepth( texture2D( shadowMap[ i ], shadowCoord.xy + vec2( dx0, dy1 ) ) );", "shadowValue += shadowDelta * float( vertexDepth > shadowDepth );", "shadowDepth = unpackDepth( texture2D( shadowMap[ i ], shadowCoord.xy + vec2( 0.0, dy1 ) ) );", "shadowValue += shadowDelta * float( vertexDepth > shadowDepth );", "shadowDepth = unpackDepth( texture2D( shadowMap[ i ], shadowCoord.xy + vec2( dx1, dy1 ) ) );", "shadowValue += shadowDelta * float( vertexDepth > shadowDepth );", "occlusion[ i ] = 1.0 - shadowDarkness * shadowValue;", "#elif defined( SHADOWMAP_TYPE_PCF_SOFT )", "float xPixelOffset = 1.0 / shadowMapPars[ i ].x;", "float yPixelOffset = 1.0 / shadowMapPars[ i ].y;", "float shadowValue = sampleShadowPCFSoft( shadowMap[ i ], shadowMapSize, shadowCoord.xy, vertexDepth );", "occlusion[ i ] = 1.0 - shadowDarkness * shadowValue;", "#elif defined( SHADOWMAP_TYPE_PCF_SOFT_HQ )", "float xPixelOffset = 1.0 / shadowMapPars[ i ].x;", "float yPixelOffset = 1.0 / shadowMapPars[ i ].y;", "float shadowValue0 = sampleShadowPCFSoft( shadowMap[ i ], shadowMapSize, shadowCoord.xy + vec2( -xPixelOffset, 0.0 ), vertexDepth );", "float shadowValue1 = sampleShadowPCFSoft( shadowMap[ i ], shadowMapSize, shadowCoord.xy + vec2(  xPixelOffset, 0.0 ), vertexDepth );", "float shadowValue2 = sampleShadowPCFSoft( shadowMap[ i ], shadowMapSize, shadowCoord.xy + vec2( 0.0, -yPixelOffset ), vertexDepth );", "float shadowValue3 = sampleShadowPCFSoft( shadowMap[ i ], shadowMapSize, shadowCoord.xy + vec2( 0.0,  yPixelOffset ), vertexDepth );", "float shadowValue = ( shadowValue0 + shadowValue1 + shadowValue2 + shadowValue3 ) * 0.25;", "occlusion[ i ] = 1.0 - shadowDarkness * shadowValue;", "#else", "vec4 rgbaDepth = texture2D( shadowMap[ i ], shadowCoord.xy );", "float fDepth = unpackDepth( rgbaDepth );", "if ( fDepth < vertexDepth )", "occlusion[ i ] = 1.0 - shadowDarkness;", "#endif", "#ifdef SHADOWMAP_CASCADE", "combinedOcclusion *= occlusion[ i ];", "#endif", "}", "#ifdef SHADOWMAP_DEBUG", "#ifdef SHADOWMAP_CASCADE", "if ( inFrustum && inFrustumCount == 1 ) gl_FragColor.xyz *= frustumColors[ i ];", "#else", "if ( inFrustum ) gl_FragColor.xyz *= frustumColors[ i ];", "#endif", "#endif", "}", "#ifdef SHADOWMAP_CASCADE", "occlusion[ DIR_INDEX_OFFSET ] = combinedOcclusion;", "#endif", "#endif"].join("\n"),
    XG.ShaderChunk.shadowmap_pars_vertex = ["#ifdef USE_SHADOWMAP", "varying vec4 vShadowCoord[ MAX_SHADOWS ];", "uniform mat4 shadowMatrix[ MAX_SHADOWS ];", "#endif"].join("\n"),
    XG.ShaderChunk.shadowmap_vertex = ["#ifdef USE_SHADOWMAP", "for( int i = 0; i < MAX_SHADOWS; i ++ ) {", "vShadowCoord[ i ] = shadowMatrix[ i ] * worldPosition;", "}", "#endif"].join("\n"),
    XG.ShaderChunk.alphatest_fragment = ["#ifdef ALPHATEST", "if ( gl_FragColor.a < ALPHATEST ) discard;", "#endif"].join("\n"),
    XG.ShaderChunk.linear_to_gamma_fragment = ["#ifdef GAMMA_OUTPUT", "gl_FragColor.xyz = sqrt( gl_FragColor.xyz );", "#endif"].join("\n"),
    XG.ShaderChunk.tonemapping_fragment = ["#ifdef TONEMAPPING", "gl_FragColor.rgb = applyTonemapping( gl_FragColor.rgb, brightness, whitePoint );", "#endif"].join("\n"),
    XG.ShaderChunk.dithering_fragment = ["#ifdef DITHERING_ENABLED", "gl_FragColor.rgb = applyDithering( gl_FragColor.rgb, gl_FragCoord.xy );", "#endif"].join("\n"),
    XG.UniformsLib.fog = {
        fogDensity: {
            type: "f",
            value: 25e-5,
            shared: !0
        },
        fogNearFar: {
            type: "v2",
            value: new XG.Vector2(1, 2e3),
            shared: !0
        },
        fogStartStrength: {
            type: "v2",
            value: new XG.Vector2(100, .1),
            shared: !0
        },
        fogColor: {
            type: "c",
            value: new XG.Color(16777215),
            shared: !0
        }
    },
    XG.UniformsLib.heightFog = {
        fogHeight: {
            type: "f",
            value: -15,
            shared: !0
        },
        fogVisibilityDistance: {
            type: "f",
            value: 50,
            shared: !0
        },
        fogFadeSpeed: {
            type: "f",
            value: .15,
            shared: !0
        },
        fogShallowDepthColor: {
            type: "c",
            value: (new XG.Color).setRGB(.0078, .5176, .7),
            shared: !0
        },
        fogDeepDepthColor: {
            type: "c",
            value: (new XG.Color).setRGB(.0039, .00196, .145),
            shared: !0
        },
        fogRgbExtinctionDistance: {
            type: "v3",
            value: new XG.Vector3(7, 30, 40),
            shared: !0
        }
    },
    XG.UniformsLib.lights = {
        directionalLightDirectionVS: {
            type: "fv3",
            value: [],
            shared: !0
        },
        directionalLightColor: {
            type: "fv3",
            value: [],
            shared: !0
        },
        directionalLightPars: {
            type: "iv1",
            value: [],
            shared: !0
        },
        hemisphereLightDirectionVS: {
            type: "fv3",
            value: [],
            shared: !0
        },
        hemisphereLightSkyColor: {
            type: "fv3",
            value: [],
            shared: !0
        },
        hemisphereLightGroundColor: {
            type: "fv3",
            value: [],
            shared: !0
        },
        pointLightColor: {
            type: "fv3",
            value: [],
            shared: !0
        },
        pointLightPositionVS: {
            type: "fv3",
            value: [],
            shared: !0
        },
        pointLightDistance: {
            type: "fv1",
            value: [],
            shared: !0
        },
        sphereLightColor: {
            type: "fv3",
            value: [],
            shared: !0
        },
        sphereLightPositionVS: {
            type: "fv3",
            value: [],
            shared: !0
        },
        sphereLightPars: {
            type: "fv3",
            value: [],
            shared: !0
        },
        tubeLightColor: {
            type: "fv3",
            value: [],
            shared: !0
        },
        tubeLightPosition0VS: {
            type: "fv3",
            value: [],
            shared: !0
        },
        tubeLightPosition1VS: {
            type: "fv3",
            value: [],
            shared: !0
        },
        tubeLightPars: {
            type: "fv2",
            value: [],
            shared: !0
        },
        spotLightColor: {
            type: "fv3",
            value: [],
            shared: !0
        },
        spotLightPositionVS: {
            type: "fv3",
            value: [],
            shared: !0
        },
        spotLightDirectionVS: {
            type: "fv3",
            value: [],
            shared: !0
        },
        spotLightPars: {
            type: "fv4",
            value: [],
            shared: !0
        },
        areaLightColor: {
            type: "fv3",
            value: [],
            shared: !0
        },
        areaLightPosition: {
            type: "fv3",
            value: [],
            shared: !0
        },
        areaLightNormal: {
            type: "fv3",
            value: [],
            shared: !0
        },
        areaLightRight: {
            type: "fv3",
            value: [],
            shared: !0
        },
        areaLightUp: {
            type: "fv3",
            value: [],
            shared: !0
        },
        areaLightPars: {
            type: "fv4",
            value: [],
            shared: !0
        },
        areaLightAttenuation: {
            type: "fv3",
            value: [],
            shared: !0
        },
        areaLightTexture: {
            type: "tv",
            value: [],
            shared: !0
        },
        imageLightTextureDiffuse: {
            type: "tv",
            value: [],
            shared: !0
        },
        imageLightTextureSpecular: {
            type: "tv",
            value: [],
            shared: !0
        },
        imageLightTextureMip: {
            type: "tv",
            value: [],
            shared: !0
        },
        imageLightPars: {
            type: "fv3",
            value: [],
            shared: !0
        },
        imageLightPositionWS: {
            type: "fv3",
            value: [],
            shared: !0
        },
        imageLightSize: {
            type: "fv3",
            value: [],
            shared: !0
        }
    },
    XG.UniformsLib.dynamicParticle = {
        time: {
            type: "f",
            value: 0
        },
        timeRange: {
            type: "f",
            value: 1.25
        },
        timeOffset: {
            type: "f",
            value: 0
        },
        numFrames: {
            type: "f",
            value: 1
        },
        frameDuration: {
            type: "f",
            value: 1
        },
        tDepth: {
            type: "t",
            value: null,
            shared: !0
        },
        viewSize: {
            type: "v2",
            value: new XG.Vector2(800, 600),
            shared: !0
        }
    },
    XG.UniformsLib.shadowmap = {
        shadowMap: {
            type: "tv",
            value: [],
            shared: !0
        },
        shadowMapPars: {
            type: "v4v",
            value: [],
            shared: !0
        },
        shadowMatrix: {
            type: "m4v",
            value: [],
            shared: !0
        }
    },
    XG.ShaderLib.emissive = {
        uniforms: XG.UniformsUtils.merge([{
            diffuse: {
                type: "v4",
                value: new XG.Vector4(.9, .9, .9, 1)
            }
        }, XG.UniformsLib.common, XG.UniformsLib.fog, XG.UniformsLib.particle]),
        vertexShader: [XG.ShaderChunk.map_pars_vertex, XG.ShaderChunk.color_pars_vertex, XG.ShaderChunk.morphtarget_pars_vertex, XG.ShaderChunk.skinning_pars_vertex, XG.ShaderChunk.particle_pars_vertex, "void main() {", XG.ShaderChunk.map_vertex, XG.ShaderChunk.color_vertex, XG.ShaderChunk.skinbase_vertex, XG.ShaderChunk.morphtarget_vertex, XG.ShaderChunk.skinning_vertex, XG.ShaderChunk.default_vertex, XG.ShaderChunk.worldpos_vertex, XG.ShaderChunk.particle_vertex, "}"].join("\n"),
        fragmentShader: ["uniform vec4 diffuse;", XG.ShaderChunk.color_pars_fragment, XG.ShaderChunk.map_pars_fragment, XG.ShaderChunk.lightmap_pars_fragment, XG.ShaderChunk.fog_pars_fragment, XG.ShaderChunk.tonemappingFragmentPars, XG.ShaderChunk.ditheringFragmentPars, XG.ShaderChunk.linearDepthFragmentPars, "void main() {", "gl_FragColor = diffuse;", "#if !defined( PARTICLE ) && ( defined( USE_MAP ) || defined( USE_LIGHTMAP ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined ( USE_NORMALGLOSSMAP ) || defined ( USE_GLOSSMAP ) || defined( USE_SPECULARMAP ) )", "vec2 uvCoord = vUv;", "#endif", XG.ShaderChunk.map_fragment, XG.ShaderChunk.alphatest_fragment, XG.ShaderChunk.lightmap_fragment, XG.ShaderChunk.color_fragment, "gl_FragColor.xyz *= lightMapIntensity;", XG.ShaderChunk.fog_fragment, XG.ShaderChunk.linear_to_gamma_fragment, XG.ShaderChunk.tonemapping_fragment, XG.ShaderChunk.dithering_fragment, "}"].join("\n")
    },
    XG.ShaderLib.phong = {
        uniforms: XG.UniformsUtils.merge([XG.UniformsLib.common, XG.UniformsLib.bump, XG.UniformsLib.normalmap, XG.UniformsLib.fog, XG.UniformsLib.heightFog, XG.UniformsLib.lights, XG.UniformsLib.shadowmap, {
            diffuse: {
                type: "v4",
                value: new XG.Vector4(.9, .9, .9, 1)
            },
            specular: {
                type: "v4",
                value: new XG.Vector4(.1, .1, .1, 30)
            },
            wrapRGB: {
                type: "v3",
                value: new XG.Vector3(1, 1, 1)
            },
            glossMap: {
                type: "t",
                value: null
            },
            specularMap: {
                type: "t",
                value: null
            },
            parallaxScale: {
                type: "f",
                value: 1
            },
            detailRepeatScale: {
                type: "v3",
                value: new XG.Vector3(1, 1, 1)
            },
            cameraNearFar: {
                type: "v2",
                value: new XG.Vector2(1, 500)
            }
        }]),
        vertexShader: ["varying vec3 vViewPosition;", "varying vec3 vNormal;", "#if defined( ATMOSPHERIC_FOG )", "varying vec4 vClipPosition;", "#endif", XG.ShaderChunk.map_pars_vertex, XG.ShaderChunk.color_pars_vertex, XG.ShaderChunk.morphtarget_pars_vertex, XG.ShaderChunk.skinning_pars_vertex, XG.ShaderChunk.shadowmap_pars_vertex, "void main() {", XG.ShaderChunk.map_vertex, XG.ShaderChunk.color_vertex, XG.ShaderChunk.morphnormal_vertex, XG.ShaderChunk.skinbase_vertex, XG.ShaderChunk.skinnormal_vertex, XG.ShaderChunk.defaultnormal_vertex, "vNormal = normalize( transformedNormal );", XG.ShaderChunk.morphtarget_vertex, XG.ShaderChunk.skinning_vertex, XG.ShaderChunk.default_vertex, "vViewPosition = mvPosition.xyz;", XG.ShaderChunk.worldpos_vertex, XG.ShaderChunk.shadowmap_vertex, "#if defined( ATMOSPHERIC_FOG )", "vClipPosition = gl_Position;", "#endif", "}"].join("\n"),
        fragmentShader: ["uniform vec4 diffuse;", "uniform vec4 specular;", XG.ShaderChunk.color_pars_fragment, XG.ShaderChunk.map_pars_fragment, XG.ShaderChunk.lightmap_pars_fragment, XG.ShaderChunk.fog_pars_fragment, XG.ShaderChunk.height_fog_pars_fragment, XG.ShaderChunk.area_lights_utils, XG.ShaderChunk.lights_phong_pars_fragment, XG.ShaderChunk.shadowmap_pars_fragment, XG.ShaderChunk.bumpmap_pars_fragment, XG.ShaderChunk.normalmap_pars_fragment, XG.ShaderChunk.parallax_pars_fragment, XG.ShaderChunk.specularmap_pars_fragment, XG.ShaderChunk.glossmap_pars_fragment, XG.ShaderChunk.tonemappingFragmentPars, XG.ShaderChunk.ditheringFragmentPars, XG.ShaderChunk.linearDepthFragmentPars, "#if defined( USE_BUMPDETAILMAP ) || defined( USE_NORMALDETAILMAP )", "uniform vec3 detailRepeatScale;", "#endif", "#if defined( ATMOSPHERIC_FOG )", "uniform vec2 cameraNearFar;", "varying vec4 vClipPosition;", "#endif", "void main() {", "gl_FragColor = vec4( vec3 ( 1.0 ), diffuse.a );", "#if !defined( PARTICLE ) && ( defined( USE_MAP ) || defined( USE_LIGHTMAP ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( USE_BUMPDETAILMAP ) || defined( USE_NORMALDETAILMAP ) || defined ( USE_NORMALGLOSSMAP ) || defined ( USE_GLOSSMAP ) || defined( USE_SPECULARMAP ) )", "vec2 uvCoord = vUv;", "#endif", "vec3 normal = normalize( vNormal );", "vec3 vertexPosition = vViewPosition;", "vec3 eyeVector = normalize( -vertexPosition );", XG.ShaderChunk.parallax_fragment, XG.ShaderChunk.map_fragment, XG.ShaderChunk.alphatest_fragment, XG.ShaderChunk.color_fragment, XG.ShaderChunk.specularmap_fragment, XG.ShaderChunk.shadowmap_fragment, XG.ShaderChunk.lightmap_fragment, XG.ShaderChunk.lights_phong_fragment, XG.ShaderChunk.height_fog_fragment, XG.ShaderChunk.fog_fragment, XG.ShaderChunk.linear_to_gamma_fragment, XG.ShaderChunk.tonemapping_fragment, XG.ShaderChunk.dithering_fragment, "vec4 pixelColor = gl_FragColor;", "#if defined( TRANSLUCENT_PASS )", "gl_FragColor = vec4( pixelColor.a );", "#endif", "}"].join("\n")
    },
    XG.ShaderLib.dynamicParticle = {
        uniforms: XG.UniformsUtils.merge([{
            diffuse: {
                type: "v4",
                value: new XG.Vector4(.9, .9, .9, 1)
            },
            cameraNearFar: {
                type: "v2",
                value: new XG.Vector2(1, 500)
            },
            additiveFactor: {
                type: "f",
                value: 0
            },
            directionalLightPositionVS: {
                type: "fv4",
                value: [],
                shared: !0
            }
        }, XG.UniformsLib.common, XG.UniformsLib.fog, XG.UniformsLib.particle, XG.UniformsLib.dynamicParticle, XG.UniformsLib.lights, XG.UniformsLib.fogAtmo]),
        vertexShader: [XG.ShaderChunk.particle_pars_vertex, "uniform float time;", "uniform float timeRange;", "uniform float timeOffset;", "#ifdef OFFSCREEN_PARTICLES", "varying vec4 vClipPosition;", "#endif", "#ifdef USE_LIGHTS", "varying vec3 vViewPosition;", "#endif", "varying vec4 vSpinLifeTime;", "attribute vec4 velocitySpinStart;", "attribute vec4 accelerationSpinSpeed;", "attribute vec4 startSizeEndSizeStartTimeLifeTime;", "void main() {", "float startSize = startSizeEndSizeStartTimeLifeTime.x;", "float endSize = startSizeEndSizeStartTimeLifeTime.y;", "float startTime = startSizeEndSizeStartTimeLifeTime.z;", "float lifeTime = startSizeEndSizeStartTimeLifeTime.w;", "vec3 velocity = velocitySpinStart.xyz;", "float spinStart = velocitySpinStart.w;", "vec3 acceleration = accelerationSpinSpeed.xyz;", "float spinSpeed = accelerationSpinSpeed.w;", "float localTime = mod( ( time - timeOffset - startTime ), timeRange );", "float percentLife = localTime / lifeTime;", "vec3 newPosition = position + velocity * localTime + acceleration * localTime * localTime;", "vec4 mvPosition = modelViewMatrix * vec4( newPosition, 1.0 );", "gl_Position = projectionMatrix * mvPosition;", "float currentSize = 0.5 * particleSize * mix( startSize, endSize, percentLife );", "currentSize *= step( 0.0, percentLife );", "currentSize *= step( -1.0, -percentLife );", "if ( currentSize == 0.0 ) gl_Position = vec4( -100000000.0 );", "#ifdef OFFSCREEN_PARTICLES", "vClipPosition = gl_Position;", "#endif", "#ifdef USE_LIGHTS", "vViewPosition = mvPosition.xyz;", "#endif", "vec4 projectedCorner = projectionMatrix * vec4( currentSize, currentSize, mvPosition.z, mvPosition.w );", "gl_PointSize = screenWidth * projectedCorner.x / projectedCorner.w;", "percentLife *= step( 0.0, percentLife );", "percentLife *= step( -1.0, -percentLife );", "vSpinLifeTime = vec4( spinStart, spinSpeed, percentLife, localTime );", "}"].join("\n"),
        fragmentShader: [XG.ShaderChunk.fog_pars_fragment, XG.ShaderChunk.tonemappingFragmentPars, XG.ShaderChunk.ditheringFragmentPars, "uniform sampler2D map;", "uniform vec4 diffuse;", "uniform float time;", "uniform float numFrames;", "uniform float frameDuration;", "uniform vec2 cameraNearFar;", "uniform float additiveFactor;", "#ifdef OFFSCREEN_PARTICLES", "uniform sampler2D tDepth;", "uniform vec2 viewSize;", "varying vec4 vClipPosition;", "#ifdef RGBA_DEPTH", "float unpackDepth( vec4 rgba ) {", "return dot( rgba, vec4( 1.0, 1.0/255.0, 1.0/65025.0, 1.0/16581375.0 ) );", "}", "#endif", "#if defined( OIT_PARTICLES )", "float alphaWeight( float a, float z ) {", "return a * max( 1e-2, min( 3.0 * 1e3, 0.03 / ( 1e-5 + pow( abs(z) / 200.0, 4.0 ) ) ) );", "}", "#endif", XG.ShaderChunk.fogAtmoFragmentPars, XG.ShaderChunk.linearDepthFragmentPars, "#endif", "#ifdef USE_LIGHTS", "#if MAX_DIR_LIGHTS > 0", "uniform vec3 directionalLightColor[ MAX_DIR_LIGHTS ];", "uniform vec4 directionalLightPositionVS[ MAX_DIR_LIGHTS ];", "uniform int directionalLightPars[ MAX_DIR_LIGHTS ];", "#endif", "#if MAX_POINT_LIGHTS > 0", "uniform vec3 pointLightColor[ MAX_POINT_LIGHTS ];", "uniform vec3 pointLightPositionVS[ MAX_POINT_LIGHTS ];", "uniform float pointLightDistance[ MAX_POINT_LIGHTS ];", "#endif", "#if MAX_SPOT_LIGHTS > 0", "uniform vec3 spotLightColor[ MAX_SPOT_LIGHTS ];", "uniform vec3 spotLightPositionVS[ MAX_SPOT_LIGHTS ];", "uniform vec3 spotLightDirectionVS[ MAX_SPOT_LIGHTS ];", "uniform vec4 spotLightPars[ MAX_SPOT_LIGHTS ];", "#endif", "varying vec3 vViewPosition;", "float computeAttenuation( float distanceToLight, float lightRange ) {", "const float cutoff = 0.3;", "float denom = distanceToLight / lightRange + 1.0;", "float attenuation = 1.0 / ( denom * denom );", "attenuation = ( attenuation - cutoff ) / ( 1.0 - cutoff );", "attenuation = max( attenuation, 0.0 );", "attenuation *= attenuation;", "return attenuation;", "}", "#endif", "varying vec4 vSpinLifeTime;", "void main() {", "#if defined( OFFSCREEN_PARTICLES )", "vec2 screenCoord = gl_FragCoord.xy / viewSize;", "#if defined( RGBA_DEPTH )", "float sceneDepth = unpackDepth( texture2D( tDepth, screenCoord ) );", "#elif defined( FLOAT_DEPTH )", "float sceneDepth = texture2D( tDepth, screenCoord ).w;", "#elif defined( TEXTURE_DEPTH )", "float sceneDepth = texture2D( tDepth, screenCoord ).x * 2.0 - 1.0;", "#endif", "float myDepth = vClipPosition.z / vClipPosition.w;", "float myLinearDepth = linearizeDepth( myDepth, cameraNearFar );", "float sceneLinearDepth = linearizeDepth( sceneDepth, cameraNearFar );", "const float scale = 0.1;", "float zFade = clamp( scale * abs( myLinearDepth - sceneLinearDepth ), 0.0, 1.0 );", "if ( myDepth > sceneDepth ) discard;", "#endif", "float spinStart = vSpinLifeTime.x;", "float spinSpeed = vSpinLifeTime.y;", "float percentLife = vSpinLifeTime.z;", "float localTime = vSpinLifeTime.w;", "const float frameStart = 0.0;", "vec2 texCoord = vec2( gl_PointCoord.x, 1.0 - gl_PointCoord.y ) - 0.5;", "float s = sin( spinStart + spinSpeed * time );", "float c = cos( spinStart + spinSpeed * time );", "vec2 rotatedCoord1 = vec2( texCoord.x * c + texCoord.y * s, -texCoord.x * s + texCoord.y * c ) + 0.5;", "rotatedCoord1 = clamp( rotatedCoord1, 0.0, 1.0 );", "vec2 rotatedCoord2 = rotatedCoord1;", "float frame1 = mod( floor( localTime / frameDuration + frameStart ), numFrames );", "float uOffset1 = frame1 / numFrames;", "rotatedCoord1.x = uOffset1 + ( rotatedCoord1.x ) * ( 1.0 / numFrames );", "vec4 pixel1 = texture2D( map, rotatedCoord1 );", "pixel1.xyz *= pixel1.xyz;", "#ifdef INTERPOLATE_PARTICLE_FRAMES", "float frame2 = mod( floor( localTime / frameDuration + frameStart + 1.0 ), numFrames );", "float uOffset2 = frame2 / numFrames;", "float frameTime = fract( localTime / frameDuration + frameStart );", "rotatedCoord2.x = uOffset2 + ( rotatedCoord2.x ) * ( 1.0 / numFrames );", "vec4 pixel2 = texture2D( map, rotatedCoord2 );", "pixel2.xyz *= pixel2.xyz;", "pixel1 = mix( pixel1, pixel2, frameTime );", "#endif", "if ( pixel1.a < 0.001 ) discard;", "vec4 particleColor = pixel1 * diffuse;", "#ifdef USE_LIGHTS", "vec3 vertexPosition = vViewPosition;", "vec3 pColor = particleColor.rgb;", "vec3 accumulatedColor = vec3( 0.0 );", "#if MAX_DIR_LIGHTS > 0", "for( int i = 0; i < MAX_DIR_LIGHTS; i ++ ) {", "vec3 lightColor = directionalLightColor[ i ];", "vec4 lightPositionDistance = directionalLightPositionVS[ i ];", "vec3 lightPosition = lightPositionDistance.xyz;", "float lightDistance = lightPositionDistance.w;", "float d = distance( lightPosition, vertexPosition );", "float attenuation = computeAttenuation( d, lightDistance );", "accumulatedColor += attenuation * lightColor * pColor;", "}", "#endif", "#if MAX_POINT_LIGHTS > 0", "for ( int i = 0; i < MAX_POINT_LIGHTS; i ++ ) {", "vec3 lightColor = pointLightColor[ i ];", "vec3 lightPosition = pointLightPositionVS[ i ];", "float lightDistance = pointLightDistance[ i ];", "float d = distance( lightPosition, vertexPosition );", "float attenuation = computeAttenuation( d, lightDistance );", "accumulatedColor += attenuation * lightColor * pColor;", "}", "#endif", "#if MAX_SPOT_LIGHTS > 0", "for ( int i = 0; i < MAX_SPOT_LIGHTS; i ++ ) {", "vec3 lightColor = spotLightColor[ i ];", "vec3 lightPosition = spotLightPositionVS[ i ];", "vec3 lightVector = lightPosition - vertexPosition;", "float lightDistance = length( lightVector );", "float spotLightAngleCos = spotLightPars[ i ].x;", "float spotLightExponent = spotLightPars[ i ].y;", "float spotLightDistance = spotLightPars[ i ].z;", "float attenuation = 1.0;", "if ( spotLightDistance > 0.0 )", "attenuation = 1.0 - min( lightDistance / spotLightDistance, 1.0 );", "lightVector = lightVector / lightDistance;", "float rho = dot( spotLightDirectionVS[ i ], lightVector );", "if ( rho > spotLightAngleCos ) {;", "float theta = spotLightAngleCos + 0.0001;", "float phi = spotLightAngleCos + 0.05;", "const float falloff = 4.0;", "float spotEffect = 0.0;", "if ( rho >= phi ) {", "spotEffect = 1.0;", "} else if ( rho <= theta ) {", "spotEffect = 0.0;", "} else { ", "spotEffect = pow( ( rho - theta ) / ( phi - theta ), falloff );", "}", "attenuation *= spotEffect;", "accumulatedColor += attenuation * lightColor * pColor;", "}", "}", "#endif", "particleColor.rgb = accumulatedColor;", "#endif", "#if defined( OFFSCREEN_PARTICLES )", "#ifdef FOG_ENABLED", "particleColor.rgb = addFog( particleColor.rgb, myLinearDepth );", "#endif", "particleColor.a *= zFade;", "#endif", "#if defined( OIT_PARTICLES ) && defined( OFFSCREEN_PARTICLES )", "float ai = particleColor.a;", "vec3 Ci = particleColor.rgb * particleColor.a;", "float wzi = alphaWeight( ai, myLinearDepth );", "#endif", "#if defined( OIT_MRT_PASS )", "gl_FragData[ 0 ] = vec4( Ci * wzi, ai );", "gl_FragData[ 1 ] = vec4( ai * wzi );", "if ( additiveFactor > 0.0 ) gl_FragData[ 1 ] = vec4( additiveFactor );", "#elif defined( OIT_ACCUMULATION_PASS )", "gl_FragColor = vec4( Ci * wzi, ai );", "#elif defined( OIT_REVEALAGE_PASS )", "gl_FragColor = vec4( ai * wzi );", "if ( additiveFactor > 0.0 ) gl_FragColor = vec4( additiveFactor );", "#elif defined( TRANSLUCENT_PASS )", "gl_FragColor = vec4( particleColor.a );", "#else", "gl_FragColor = particleColor;", "#endif", "}"].join("\n")
    },
    XG.ShaderLib.depthRGBA = {
        uniforms: {
            slopeScale: {
                type: "f",
                value: 2,
                shared: !0
            },
            slopeBias: {
                type: "f",
                value: 0,
                shared: !0
            },
            slopeMax: {
                type: "f",
                value: .001,
                shared: !0
            },
            epsilon: {
                type: "f",
                value: .1
            },
            alphaTest: {
                type: "f",
                value: .5
            },
            map: {
                type: "t",
                value: null
            }
        },
        vertexShader: [XG.ShaderChunk.morphtarget_pars_vertex, XG.ShaderChunk.skinning_pars_vertex, "#ifdef SPRITE", "attribute vec3 offset;", "attribute vec2 scale;", "varying vec2 vUv;", "#endif", "void main() {", "#ifdef SPRITE", "#ifdef BILLBOARD", "vec4 tmpPosition = modelViewMatrix * vec4( offset, 1.0 ) + vec4( position * vec3( scale, 1.0 ), 0.0 );", "gl_Position = projectionMatrix * tmpPosition;", "#else", "vec3 spritePosition = position * vec3( scale, 1.0 ) + offset;", "vec4 mvPosition = modelViewMatrix * vec4( spritePosition, 1.0 );", "gl_Position = projectionMatrix * mvPosition;", "#endif", "vUv = uv;", "#else", XG.ShaderChunk.skinbase_vertex, XG.ShaderChunk.morphtarget_vertex, XG.ShaderChunk.skinning_vertex, XG.ShaderChunk.default_vertex, "#endif", "}"].join("\n"),
        fragmentShader: ["#ifdef SPRITE", "uniform float epsilon;", "uniform float alphaTest;", "uniform sampler2D map;", "varying vec2 vUv;", "#endif", "#if !defined( DEPTH_TEXTURES )", "#ifdef SLOPE_DEPTH_BIAS", "uniform float slopeScale;", "uniform float slopeBias;", "uniform float slopeMax;", "#endif", "vec4 pack_depth( const in float depth ) {", "const vec4 bit_shift = vec4( 256.0 * 256.0 * 256.0, 256.0 * 256.0, 256.0, 1.0 );", "const vec4 bit_mask  = vec4( 0.0, 1.0 / 256.0, 1.0 / 256.0, 1.0 / 256.0 );", "vec4 res = fract( depth * bit_shift );", "res -= res.xxyz * bit_mask;", "return res;", "}", "#endif", "void main() {", "#ifdef SPRITE", "vec4 texture = texture2D( map, vUv );", "#ifdef SDF", "#ifdef GL_OES_standard_derivatives", "float w = clamp( 200.0 * epsilon * ( abs( dFdx( vUv.x ) ) + abs( dFdy( vUv.y ) ) ), 0.0, 0.5 );", "#else", "float w = epsilon;", "#endif", "float alpha = smoothstep( 0.5 - w, 0.5 + w, texture.r );", "alpha = pow( alpha, 1.0/2.2 );", "#else", "float alpha = texture.a;", "#endif", "if ( alpha < alphaTest ) discard;", "#endif", "#ifndef DEPTH_TEXTURES", "float depth = gl_FragCoord.z;", "#ifdef SLOPE_DEPTH_BIAS", "float dx = dFdx( depth );", "float dy = dFdy( depth );", "float m = max( abs(dx), abs(dy) );", "m = min( m, slopeMax );", "depth += m * slopeScale + slopeBias;", "#endif", "gl_FragColor = pack_depth( depth );", "#endif", "}"].join("\n")
    },
    XG.DeferredUniformsLib = {},
    XG.DeferredShaderChunk = {},
    XG.DeferredShaders = {},
    XG.DeferredUniformsLib.gbuffers = {
        samplerColor: {
            type: "t",
            value: null,
            shared: !0
        },
        samplerNormalDepth: {
            type: "t",
            value: null,
            shared: !0
        },
        samplerDiffuseRGB: {
            type: "t",
            value: null,
            shared: !0
        },
        samplerSpecularRGB: {
            type: "t",
            value: null,
            shared: !0
        },
        samplerWrapRGB: {
            type: "t",
            value: null,
            shared: !0
        },
        samplerNormal: {
            type: "t",
            value: null,
            shared: !0
        },
        samplerDepth: {
            type: "t",
            value: null,
            shared: !0
        },
        viewSize: {
            type: "v2",
            value: new XG.Vector2(800, 600),
            shared: !0
        }
    },
    XG.DeferredUniformsLib.multiShadowMaps = {
        samplerShadowMap: {
            type: "tv",
            value: []
        },
        shadowMapSize: {
            type: "v2",
            value: new XG.Vector2(512, 512)
        },
        shadowDarkness: {
            type: "f",
            value: .5
        },
        shadowBias: {
            type: "f",
            value: 0
        },
        matShadow: {
            type: "m4v",
            value: []
        }
    },
    XG.DeferredUniformsLib.projectedTexture = {
        samplerTexture: {
            type: "t",
            value: null
        },
        textureBias: {
            type: "f",
            value: 0
        },
        matTexture: {
            type: "m4",
            value: new XG.Matrix4
        }
    },
    XG.DeferredShaderChunk.gbuffersUniforms = ["#ifdef USE_MRT", "uniform sampler2D samplerDiffuseRGB;", "uniform sampler2D samplerSpecularRGB;", "uniform sampler2D samplerWrapRGB;", "uniform sampler2D samplerNormal;", "uniform sampler2D samplerDepth;", "#else", "uniform sampler2D samplerColor;", "uniform sampler2D samplerNormalDepth;", "#endif", "uniform vec2 viewSize;"].join("\n"),
    XG.DeferredShaderChunk.multiShadowMapsUniforms = ["#ifdef USE_SHADOWMAP", "uniform mat4 matShadow[ SHADOWMAP_COUNT ];", "uniform sampler2D samplerShadowMap[ SHADOWMAP_COUNT ];", "uniform float shadowBias;", "uniform float shadowDarkness;", "uniform vec2 shadowMapSize;", "#endif"].join("\n"),
    XG.DeferredShaderChunk.projectedTextureUniforms = ["#ifdef PROJECTED_TEXTURE", "uniform sampler2D samplerTexture;", "uniform float textureBias;", "uniform mat4 matTexture;", "#endif"].join("\n"),
    XG.DeferredShaderChunk.packFloat = ["const float unit = 255.0/256.0;", "float vec3_to_float( vec3 data ) {", "highp float compressed = dot( floor( data * 255.0 + 0.5 ), vec3( 1.0, 256.0, 65536.0 ) );", "return compressed;", "}", "float vec21_to_float( float dataHi, float dataLo ) {", "highp float compressed = floor( dataHi ) + unit * dataLo;", "return compressed;", "}", "vec3 packWrapAroundShininess( float wrapAround, float shininess ) {", "vec3 tmp;", "tmp.r = wrapAround + 0.5;", "tmp.b = fract( shininess / 256.0 );", "tmp.g = floor( shininess / 256.0 ) / 256.0;", "return tmp;", "}", "vec4 packDepth( const in float depth ) {", "vec4 enc = vec4( 1.0, 255.0, 65025.0, 16581375.0 ) * depth;", "enc = fract( enc );", "enc -= enc.yzww * vec4( 1.0/255.0, 1.0/255.0, 1.0/255.0, 0.0 );", "return enc;", "}"].join("\n"),
    XG.DeferredShaderChunk.unpackFloat = ["const float unitInverse = 256.0/255.0;", "vec3 float_to_vec3( float data ) {", "vec3 uncompressed;", "uncompressed.z = data / 65536.0;", "uncompressed.y = 256.0 * fract( uncompressed.z );", "uncompressed.x = 256.0 * fract( uncompressed.y );", "return floor( uncompressed ) / 255.0;", "}", "vec2 float_to_vec21( float data ) {", "vec2 uncompressed;", "uncompressed.x = floor( data );", "uncompressed.y = fract( data ) * unitInverse;", "return uncompressed;", "}", "float unpackDepth( const in vec4 rgba ) {", "return clamp( dot( rgba, vec4( 1.0, 1.0/255.0, 1.0/65025.0, 1.0/16581375.0 ) ), 0.0, 1.0 );", "}"].join("\n"),
    XG.DeferredShaderChunk.computeVertexPositionVS = ["vec2 texCoord = gl_FragCoord.xy / viewSize;", "#ifdef USE_MRT", "#ifdef TEXTURE_DEPTH", "vec4 texDepth = texture2D( samplerDepth, texCoord );", "float z = texDepth.x * 2.0 - 1.0;", "#else", "vec4 packedDepth = texture2D( samplerDepth, texCoord );", "float z = unpackDepth( packedDepth );", "#endif", "#else", "vec4 normalDepth = texture2D( samplerNormalDepth, texCoord );", "float z = normalDepth.w;", "#endif", "if ( z <= 0.0 || z >= 1.0 ) discard;", "vec2 xy = texCoord * 2.0 - 1.0;", "vec4 vertexPositionProjected = vec4( xy, z, 1.0 );", "vec4 vertexPositionVS = matProjInverse * vertexPositionProjected;", "vertexPositionVS.xyz /= vertexPositionVS.w;", "vertexPositionVS.w = 1.0;"].join("\n"),
    XG.DeferredShaderChunk.computeNormal = ["#ifdef USE_MRT", "vec4 normalTex = texture2D( samplerNormal, texCoord );", "vec3 normal = normalTex.xyz * 2.0 - 1.0;", "#else", "vec3 normal = normalDepth.xyz * 2.0 - 1.0;", "#endif", "normal = normalize( normal );"].join("\n"),
    XG.DeferredShaderChunk.unpackColorMap = ["#ifdef USE_MRT", "vec4 albedoShininessLo = texture2D( samplerDiffuseRGB, texCoord );", "vec3 albedo = albedoShininessLo.rgb * albedoShininessLo.rgb;", "vec4 specularColorShininessHi = texture2D( samplerSpecularRGB, texCoord );", "vec3 specularColor = specularColorShininessHi.rgb * specularColorShininessHi.rgb;", "float shininess = specularColorShininessHi.a * 256.0 * 256.0 + albedoShininessLo.a * 256.0;", "vec4 wrapRGBWrapAround = texture2D( samplerWrapRGB, texCoord );", "vec3 wrapRGB = wrapRGBWrapAround.rgb;", "float wrapAround = sign( wrapRGBWrapAround.a - 0.5 );", "float lightMapIntensity = normalTex.a;", "#else", "vec4 colorMap = texture2D( samplerColor, texCoord );", "vec3 albedo = float_to_vec3( abs( colorMap.x ) );", "albedo *= albedo;", "vec3 specularColor = float_to_vec3( abs( colorMap.y ) );", "specularColor *= specularColor;", "vec3 wrapRGB = float_to_vec3( abs( colorMap.w ) );", "vec2 shininessLightmap = float_to_vec21( abs( colorMap.z ) );", "float shininess = shininessLightmap.x;", "float lightMapIntensity = shininessLightmap.y;", "float wrapAround = sign( colorMap.z );", "#endif"].join("\n"),
    XG.DeferredShaderChunk.computeDiffuse = ["float dotLNUnclamped = dot( lightVector, normal );", "float dotLN = max( dotLNUnclamped, 0.0 );", "vec3 diffuse = vec3( dotLN );", "if ( wrapAround < 0.0 ) {", "float dotLNHalf = max( 0.25 * dotLNUnclamped + 0.25, 0.0 );", "diffuse = mix( diffuse, vec3( dotLNHalf ), wrapRGB );", "}"].join("\n"),
    XG.DeferredShaderChunk.geometryFactor = ["float SmithGeometryFactor1( vec3 H, vec3 V, vec3 N, float shininess ) {", "float dotVN = dot( V, N );", "float dotVH = dot( V, H );", "if ( ( dotVH / dotVN ) <= 0.0 ) return 0.0;", "float f = acos( dotVN );", "float a = sqrt( 0.5 * shininess + 1.0 ) / tan( f );", "float G = 1.0;", "if ( a < 1.6 )", "G = ( 3.535 * a + 2.181 * a * a ) / ( 1.0 + 2.276 * a + 2.577 * a * a );", "return G;", "}", "float SmithGeometryFactor2( float dotLN, vec3 V, vec3 N, float shininess ) {", "float dotNV = max( dot( N, V ), 0.0 );", "float a = 1.0 / ( sqrt( 0.7854 * shininess + 1.571 ) );", "return 1.0 / ( ( dotLN * ( 1.0 - a ) + a ) * ( dotNV * ( 1.0 - a ) + a ) );", "}", "float KelemenGeometryFactor( float dotLH ) {", "return 1.0 / ( dotLH * dotLH );", "}", "float GGX_SchlickGeometryFactor_V1( in float k, in float dotNX ) {", "return dotNX / ( dotNX * ( 1.0 - k ) + k );", "}", "float GGX_SchlickGeometryFactor_V2( in float k, in float dotNX ) {", "return 1.0 / ( dotNX + sqrt( k + ( 1.0 - k ) * dotNX * dotNX ) );", "}"].join("\n"),
    XG.DeferredShaderChunk.environmentBRDF = ["vec3 EnvironmentBRDF( float gloss, float dotNV, vec3 rf0 ) {", "vec4 t = vec4( 1.0 / 0.96, 0.475, ( 0.0275 - 0.25 * 0.04 ) / 0.96, 0.25 );", "t *= vec4( gloss );", "t += vec4( 0.0, 0.0, ( 0.015 - 0.75 * 0.04 ) / 0.96, 0.75 );", "float a0 = t.x * min( t.y, exp2( -9.28 * dotNV ) ) + t.z;", "float a1 = t.w;", "return clamp( a0 + rf0 * ( a1 - a0 ), 0.0, 1.0 );", "}"].join("\n"),
    XG.DeferredShaderChunk.specularBRDF = ["float saturate( float x ) {", "return clamp( x, 0.0, 1.0 );", "}", "float GGX_Specular( in float m, in vec3 n, in vec3 h, in vec3 v, in vec3 l ) {", "float nDotH = saturate( dot( n, h ) );", "float nDotL = saturate( dot( n, l ) );", "float nDotV = saturate( dot( n, v ) );", "float nDotH2 = nDotH * nDotH;", "float m2 = pow( m, 4.0 );", "float d = m2 / ( pow( nDotH * nDotH * ( m2 - 1.0 ) + 1.0, 2.0 ) );", "float v1i = GGX_SchlickGeometryFactor_V2( m2, nDotL );", "float v1o = GGX_SchlickGeometryFactor_V2( m2, nDotV );", "float vis = v1i * v1o;", "return d * vis;", "}", "float BlinnPhong_Specular( in float shininess, in float dotLN, in float dotNormalHalf, in vec3 eyeVector, in vec3 normal ) {", "float specularNormalization = shininess * 0.125 + 0.25;", "float geo = SmithGeometryFactor2( dotLN, eyeVector, normal, shininess );", "return ( specularNormalization * geo ) * max( pow( dotNormalHalf, shininess ), 0.0 );", "}"].join("\n"),
    XG.DeferredShaderChunk.computeSpecular = ["vec3 eyeVector = normalize( -vertexPositionVS.xyz );", "vec3 halfVector = normalize( lightVector + eyeVector );", "float dotNormalHalf = max( dot( normal, halfVector ), 0.0 );", "float dotLightHalf = max( dot( lightVector, halfVector ), 0.0 );", "vec3 fresnel = specularColor + ( 1.0 - specularColor ) * pow( 1.0 - dotLightHalf, 5.0 );", "fresnel *= float( dot( specularColor, vec3( 1.0 ) ) > 0.0 );", "#if defined( BRDF_BLINN_PHONG )", "vec3 specular = BlinnPhong_Specular( shininess, dotLN, dotNormalHalf, eyeVector, normal ) * ( fresnel * dotLN );", "#elif defined( BRDF_GGX )", "float roughness = saturate( sqrt( 8.0 / ( shininess + 7.0 ) ) );", "vec3 specular = GGX_Specular( roughness, normal, halfVector, eyeVector, lightVector ) * ( fresnel * dotLN );", "#else", "vec3 specular = specularColor * max( pow( dotNormalHalf, shininess ), 0.0 ) * dotLN;", "#endif"].join("\n"),
    XG.DeferredShaderChunk.combine = ["vec3 light = lightIntensity * lightColor;", "gl_FragColor = vec4( light * ( albedo * diffuse + specular ), attenuation );"].join("\n"),
    XG.DeferredShaderChunk.directionalOcclusion = ["#ifdef OCCLUSION_ENABLED", "uniform mat4 matProj;", "float checkOcclusion( in vec3 pointVS ) {", "vec4 pointCS = matProj * vec4( pointVS, 1.0 );", "pointCS.xyz /= pointCS.w;", "vec2 pointUV = pointCS.xy * 0.5 + 0.5;", "#ifdef USE_MRT", "#ifdef TEXTURE_DEPTH", "vec4 depthSample = texture2D( samplerDepth, pointUV );", "float sampleZ = depthSample.x * 2.0 - 1.0;", "#else", "vec4 depthSample = texture2D( samplerDepth, pointUV );", "float sampleZ = unpackDepth( depthSample );", "#endif", "#else", "vec4 normalDepthSample = texture2D( samplerNormalDepth, pointUV );", "float sampleZ = normalDepthSample.w;", "#endif", "float occlusion = 1.0;", "if ( pointCS.z > sampleZ ) occlusion = 0.0;", "return occlusion;", "}", "vec2 rand( const in vec2 coord ) {", "float nx = dot ( coord, vec2( 12.9898, 78.233 ) );", "float ny = dot ( coord, vec2( 25.9796, 156.466 ) );", "vec2 noise = clamp( fract ( 43758.5453 * sin( vec2( nx, ny ) ) ), 0.0, 1.0 );", "return noise;", "}", "#endif"].join("\n"),
    XG.DeferredShaderChunk.shadowMapPCF = ["float sampleShadowPCF( sampler2D shadowMap, vec2 shadowMapSize, vec2 shadowCoord, float vertexDepth ) {", "float shadowDepth;", "float shadowValue = 0.0;", "const float shadowDelta = 1.0 / 9.0;", "float xPixelOffset = 1.0 / shadowMapSize.x;", "float yPixelOffset = 1.0 / shadowMapSize.y;", "float dx0 = -1.25 * xPixelOffset;", "float dy0 = -1.25 * yPixelOffset;", "float dx1 = 1.25 * xPixelOffset;", "float dy1 = 1.25 * yPixelOffset;", "shadowDepth = texture2D( shadowMap, shadowCoord + vec2( dx0, dy0 ) ).x;", "shadowValue += shadowDelta * float( vertexDepth > shadowDepth );", "shadowDepth = texture2D( shadowMap, shadowCoord + vec2( 0.0, dy0 ) ).x;", "shadowValue += shadowDelta * float( vertexDepth > shadowDepth );", "shadowDepth = texture2D( shadowMap, shadowCoord + vec2( dx1, dy0 ) ).x;", "shadowValue += shadowDelta * float( vertexDepth > shadowDepth );", "shadowDepth = texture2D( shadowMap, shadowCoord + vec2( dx0, 0.0 ) ).x;", "shadowValue += shadowDelta * float( vertexDepth > shadowDepth );", "shadowDepth = texture2D( shadowMap, shadowCoord ).x;", "shadowValue += shadowDelta * float( vertexDepth > shadowDepth );", "shadowDepth = texture2D( shadowMap, shadowCoord + vec2( dx1, 0.0 ) ).x;", "shadowValue += shadowDelta * float( vertexDepth > shadowDepth );", "shadowDepth = texture2D( shadowMap, shadowCoord + vec2( dx0, dy1 ) ).x;", "shadowValue += shadowDelta * float( vertexDepth > shadowDepth );", "shadowDepth = texture2D( shadowMap, shadowCoord + vec2( 0.0, dy1 ) ).x;", "shadowValue += shadowDelta * float( vertexDepth > shadowDepth );", "shadowDepth = texture2D( shadowMap, shadowCoord + vec2( dx1, dy1 ) ).x;", "shadowValue += shadowDelta * float( vertexDepth > shadowDepth );", "return shadowValue;", "}"].join("\n"),
    XG.DeferredShaderChunk.shadowMapPCFSoft = ["float sampleShadowPCFSoft( sampler2D shadowMap, vec2 shadowMapSize, vec2 shadowCoord, float vertexDepth ) {", "float shadowDepth;", "float shadow = 0.0;", "float xPixelOffset = 1.0 / shadowMapSize.x;", "float yPixelOffset = 1.0 / shadowMapSize.y;", "float dx0 = -1.0 * xPixelOffset;", "float dy0 = -1.0 * yPixelOffset;", "float dx1 = 1.0 * xPixelOffset;", "float dy1 = 1.0 * yPixelOffset;", "mat3 shadowKernel;", "shadowDepth = texture2D( shadowMap, shadowCoord + vec2( dx0, dy0 ) ).x;", "shadowKernel[0][0] = float( vertexDepth > shadowDepth );", "shadowDepth = texture2D( shadowMap, shadowCoord + vec2( dx0, 0.0 ) ).x;", "shadowKernel[0][1] = float( vertexDepth > shadowDepth );", "shadowDepth = texture2D( shadowMap, shadowCoord + vec2( dx0, dy1 ) ).x;", "shadowKernel[0][2] = float( vertexDepth > shadowDepth );", "shadowDepth = texture2D( shadowMap, shadowCoord + vec2( 0.0, dy0 ) ).x;", "shadowKernel[1][0] = float( vertexDepth > shadowDepth );", "shadowDepth = texture2D( shadowMap, shadowCoord ).x;", "shadowKernel[1][1] = float( vertexDepth > shadowDepth );", "shadowDepth = texture2D( shadowMap, shadowCoord + vec2( 0.0, dy1 ) ).x;", "shadowKernel[1][2] = float( vertexDepth > shadowDepth );", "shadowDepth = texture2D( shadowMap, shadowCoord + vec2( dx1, dy0 ) ).x;", "shadowKernel[2][0] = float( vertexDepth > shadowDepth );", "shadowDepth = texture2D( shadowMap, shadowCoord + vec2( dx1, 0.0 ) ).x;", "shadowKernel[2][1] = float( vertexDepth > shadowDepth );", "shadowDepth = texture2D( shadowMap, shadowCoord + vec2( dx1, dy1 ) ).x;", "shadowKernel[2][2] = float( vertexDepth > shadowDepth );", "shadowKernel *= 0.25;", "vec2 fractionalCoord = 1.0 - fract( shadowCoord * shadowMapSize );", "shadowKernel[0] = mix( shadowKernel[1], shadowKernel[0], fractionalCoord.x );", "shadowKernel[1] = mix( shadowKernel[2], shadowKernel[1], fractionalCoord.x );", "vec4 shadowValues;", "shadowValues.x = mix( shadowKernel[0][1], shadowKernel[0][0], fractionalCoord.y );", "shadowValues.y = mix( shadowKernel[0][2], shadowKernel[0][1], fractionalCoord.y );", "shadowValues.z = mix( shadowKernel[1][1], shadowKernel[1][0], fractionalCoord.y );", "shadowValues.w = mix( shadowKernel[1][2], shadowKernel[1][1], fractionalCoord.y );", "float shadowValue = dot( shadowValues, vec4( 1.0 ) );", "return shadowValue;", "}"].join("\n"),
    XG.DeferredShaderChunk.normalsParsFragment = ["#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( USE_NORMALGLOSSMAP )", "varying vec3 vViewPosition;", "#endif", XG.ShaderChunk.bumpmap_pars_fragment, XG.ShaderChunk.normalmap_pars_fragment, "#if defined( USE_BUMPDETAILMAP ) || defined( USE_NORMALDETAILMAP )", "uniform vec3 detailRepeatScale;", "#endif", "varying vec3 normalView;"].join("\n"),
    XG.DeferredShaderChunk.normalsFragment = ["#if defined( USE_NORMALMAP ) || defined( USE_NORMALGLOSSMAP )", "#ifdef USE_NORMALDETAILMAP", "vec4 normalDetail = texture2D( normalDetailMap, uvCoord *  detailRepeatScale.xy ) * 2.0 - 1.0;", "normalDetail.rgb = normalize( normalDetail.rgb * vec3( detailRepeatScale.zz, 1.0 ) ) * 0.5 + 0.5;", "vec3 n1 = normalGloss.xyz  * vec3(  2.0,  2.0, 2.0 ) + vec3( -1.0, -1.0,  0.0 );", "vec3 n2 = normalDetail.xyz * vec3( -2.0, -2.0, 2.0 ) + vec3(  1.0,  1.0, -1.0 );", "normalGloss.xyz  = normalize( n1 * dot( n1, n2 ) / n1.z - n2 ) * 0.5 + 0.5;", "#endif", "normal = perturbNormal2Arb( vViewPosition, normal, normalGloss.xyz, uvCoord );", "#elif defined( USE_BUMPMAP )", "normal = perturbNormalArb( vViewPosition, normal, dHdxy_fwd( bumpMap, uvCoord, bumpScale ) );", "#endif", "#ifdef USE_BUMPDETAILMAP", "normal = perturbNormalArb( vViewPosition, normal, dHdxy_fwd( bumpDetailMap, uvCoord * detailRepeatScale.xy, detailRepeatScale.z ) );", "#endif", "#if defined ( USE_NORMALDETAILMAP ) && ! ( defined( USE_NORMALMAP ) || defined( USE_NORMALGLOSSMAP ) )", "vec4 normalDetail = texture2D( normalDetailMap, uvCoord * detailRepeatScale.xy ) * 2.0 - 1.0;", "normalDetail.rgb = normalize( normalDetail.rgb * vec3( detailRepeatScale.zz, 1.0 ) ) * 0.5 + 0.5;", "normal = perturbNormal2Arb( vViewPosition, normal, normalDetail.xyz, uvCoord * detailRepeatScale.xy );", "#endif", "#ifdef DOUBLE_SIDED", "float flipNormal = 2.0 * float( gl_FrontFacing ) - 1.0;", "normal = flipNormal * normal;", "#endif", "normal = normal * 0.5 + 0.5;"].join("\n"),
    XG.DeferredShaderChunk.colorsFragment = ["float shininess = specular.a;", "float wrapAround = diffuse.a;", "vec4 diffuseColor  = vec4( diffuse.rgb, 1.0 );", "vec4 specularColor = vec4( specular.rgb, 1.0 );", "#ifdef USE_MAP", "#ifdef PARTICLE", "vec2 texCoord = vec2( gl_PointCoord.x, 1.0 - gl_PointCoord.y );", "#else", "vec2 texCoord = uvCoord;", "#endif", "vec4 diffuseMapColor = texture2D( map, texCoord );", "diffuseColor *= diffuseMapColor;", "#endif", "#ifdef ALPHATEST", "if ( diffuseColor.a < ALPHATEST ) discard;", "#endif", "#ifdef USE_COLOR", "diffuseColor.rgb *= vColor;", "#endif", XG.ShaderChunk.specularmap_fragment, "specularColor.rgb *= specularMapColor;", "#ifdef USE_LIGHTMAP", "float lightMapIntensity = texture2D( lightMap, uvCoord ).r;", "#else", "float lightMapIntensity = 1.0;", "#endif", "#if defined( USE_GLOSSMAP )", "vec4 glossMapVal = texture2D( glossMap, uvCoord );", "float gloss = exp2( 13.0 * glossMapVal.r + 1.0 );", "#elif defined( USE_NORMALGLOSSMAP )", "float gloss = exp2( 13.0 * normalGloss.a + 1.0 );", "#else", "float gloss = 1.0;", "#endif", "shininess = clamp( shininess * gloss, 0.0, 8192.0 );"].join("\n"),
    XG.DeferredShaderChunk.hemiTerm = ["const float maxShininess = 8192.0;", "float gloss = min( shininess / maxShininess, 1.0 );", "vec3 fresnelHemi = EnvironmentBRDF( gloss, dot( eyeVector, halfVector ), specularColor );", "float dotProductHemi = dot( normal, lightVectorHemi );", "float hemiDiffuseWeight = clamp( 0.5 * dotProductHemi + 0.5, 0.0, 1.0 );", "vec3 diffuseHemi = ( 1.0 - fresnelHemi ) * mix( lightColorGround, lightColorSky, hemiDiffuseWeight );", "vec3 R = reflect( -eyeVector, normal );", "R = normalize( R );", "float hemiSpecularWeight = clamp( dot( R, lightVectorHemi ) * 0.5 + 0.5, 0.0, 1.0 );", "vec3 specularHemi = fresnelHemi * mix( lightColorGround, lightColorSky, hemiSpecularWeight );", "vec3 hemiTerm = lightIntensityHemi * ( albedo * diffuseHemi + specularHemi );", "hemiTerm *= lightMapIntensity;", "#ifdef USE_SSAO", "float hemiOcclusion = texture2D( samplerSSAO, texCoord ).x;", "hemiTerm *= hemiOcclusion * hemiOcclusion;", "#endif"].join("\n"),
    XG.DeferredShaderChunk.shadowPrep = ["float sectorOcclusion = 1.0;", "vec4 posLightCS = matShadow[ i ] * vertexPositionVS;", "vec2 shadowCoord = ( posLightCS.xy / posLightCS.w ) * 0.5 + 0.5;", "bvec4 inFrustumVec = bvec4 ( shadowCoord.x >= 0.0, shadowCoord.x <= 1.0, shadowCoord.y >= 0.0, shadowCoord.y <= 1.0 );", "bool inFrustum = all( inFrustumVec );"].join("\n"),
    XG.DeferredShaderChunk.shadowCheck = ["float vertexDepth = posLightCS.z / posLightCS.w;", "#if defined( DEPTH_TEXTURES )", "vertexDepth = vertexDepth * 0.5 + 0.5;", "#endif", "#if !defined( SLOPE_DEPTH_BIAS )", "vertexDepth -= shadowBias;", "#endif", "#if defined( SHADOWMAP_TYPE_PCF )", "float shadowValue = sampleShadowPCF( samplerShadowMap[ i ], shadowMapSize, shadowCoord, vertexDepth );", "#elif defined( SHADOWMAP_TYPE_PCF_SOFT )", "float shadowValue = sampleShadowPCFSoft( samplerShadowMap[ i ], shadowMapSize, shadowCoord, vertexDepth );", "#elif defined( SHADOWMAP_TYPE_PCF_SOFT_HQ )", "float xPixelOffset = 2.0 / shadowMapSize.x;", "float yPixelOffset = 2.0 / shadowMapSize.y;", "float shadowValue0 = sampleShadowPCFSoft( samplerShadowMap[ i ], shadowMapSize, shadowCoord + vec2( -xPixelOffset, 0.0 ), vertexDepth );", "float shadowValue1 = sampleShadowPCFSoft( samplerShadowMap[ i ], shadowMapSize, shadowCoord + vec2(  xPixelOffset, 0.0 ), vertexDepth );", "float shadowValue2 = sampleShadowPCFSoft( samplerShadowMap[ i ], shadowMapSize, shadowCoord + vec2( 0.0, -yPixelOffset ), vertexDepth );", "float shadowValue3 = sampleShadowPCFSoft( samplerShadowMap[ i ], shadowMapSize, shadowCoord + vec2( 0.0,  yPixelOffset ), vertexDepth );", "float shadowValue = ( shadowValue0 + shadowValue1 + shadowValue2 + shadowValue3 ) * 0.25;", "#else", "float shadowDepth = texture2D( samplerShadowMap[ i ], shadowCoord ).x;", "float shadowValue = float( vertexDepth > shadowDepth );", "#endif", "sectorOcclusion = 1.0 - shadowDarkness * shadowValue;", "occlusion *= sectorOcclusion;"].join("\n"),
    XG.DeferredShaderChunk.directionalShadows = ["float occlusion = 1.0;", "#ifdef USE_SHADOWMAP", "#ifdef SHADOWMAP_DEBUG", "vec3 frustumColors[5];", "frustumColors[0] = vec3( 1.0, 0.0, 0.0 );", "frustumColors[1] = vec3( 0.0, 1.0, 0.0 );", "frustumColors[2] = vec3( 0.0, 0.0, 1.0 );", "frustumColors[3] = vec3( 0.0, 0.5, 1.0 );", "frustumColors[4] = vec3( 0.2, 0.5, 1.0 );", "vec3 debugColor = vec3( 1.0 );", "#endif", "#ifdef OSX_HACK", "bool found = false;", "#endif", "for ( int i = 0; i < SHADOWMAP_COUNT; i ++ ) {", XG.DeferredShaderChunk.shadowPrep, "#ifdef OSX_HACK", "if ( inFrustum && !found ) {", "#else", "if ( inFrustum ) {", "#endif", XG.DeferredShaderChunk.shadowCheck, "#ifdef SHADOWMAP_DEBUG", "debugColor *= frustumColors[ i ];", "#endif", "#if SHADOWMAP_COUNT > 1", "#ifdef OSX_HACK", "found = true;", "#else", "break;", "#endif", "#endif", "}", "}", "#endif"].join("\n"),
    XG.DeferredShaderChunk.directionalProjectedTexture = ["#ifdef PROJECTED_TEXTURE", "vec4 posTextureCS = matTexture * vertexPositionVS;", "#ifdef PROJECTED_SHADOW", "vec2 textureCoord = ( posTextureCS.xy / posTextureCS.w ) * 0.5 + 0.5;", "bvec4 inTexFrustumVec = bvec4 ( textureCoord.x >= 0.0, textureCoord.x <= 1.0, textureCoord.y >= 0.0, textureCoord.y <= 1.0 );", "bool inTexFrustum = all( inTexFrustumVec );", "if ( inTexFrustum ) {", "vec4 textureColor = texture2DProj( samplerTexture, posTextureCS, textureBias );", "float translucency = 1.0 - textureColor.r * shadowDarkness;", "occlusion = min( occlusion, translucency );", "}", "#else", "vec4 textureColor = texture2DProj( samplerTexture, posTextureCS, textureBias );", "textureColor.rgb *= textureColor.rgb;", "diffuse *= textureColor.rgb;", "specular *= textureColor.rgb;", "#endif", "#endif"].join("\n"),
    XG.DeferredShaders.combined = {
        uniforms: XG.UniformsUtils.merge([XG.UniformsLib.common, XG.UniformsLib.particle, XG.UniformsLib.bump, XG.UniformsLib.normalmap, {
            diffuse: {
                type: "v4",
                value: new XG.Vector4(1, 1, 1, 1)
            },
            specular: {
                type: "v4",
                value: new XG.Vector4(.1, .1, .1, 30)
            },
            wrapRGB: {
                type: "v3",
                value: new XG.Vector3(1, 1, 1)
            },
            detailRepeatScale: {
                type: "v3",
                value: new XG.Vector3(1, 1, 1)
            },
            glossMap: {
                type: "t",
                value: null
            },
            specularMap: {
                type: "t",
                value: null
            },
            parallaxScale: {
                type: "f",
                value: 1
            }
        }]),
        fragmentShader: ["uniform vec4 diffuse;", "uniform vec4 specular;", "uniform vec3 wrapRGB;", "#ifndef TEXTURE_DEPTH", "varying vec4 clipPos;", "#endif", XG.DeferredShaderChunk.normalsParsFragment, XG.DeferredShaderChunk.packFloat, XG.ShaderChunk.color_pars_fragment, XG.ShaderChunk.map_pars_fragment, XG.ShaderChunk.lightmap_pars_fragment, XG.ShaderChunk.specularmap_pars_fragment, XG.ShaderChunk.glossmap_pars_fragment, XG.ShaderChunk.parallax_pars_fragment, "void main() {", "#if !defined( PARTICLE ) && ( defined( USE_MAP ) || defined( USE_LIGHTMAP ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined ( USE_NORMALGLOSSMAP ) || defined ( USE_GLOSSMAP ) || defined( USE_SPECULARMAP ) )", "vec2 uvCoord = vUv;", "#endif", "vec3 normal = normalize( normalView );", "#if defined( USE_BUMPMAP ) && defined( USE_PARALLAX )", "vec3 eyeVector = normalize( -vViewPosition );", "#endif", XG.ShaderChunk.parallax_fragment, "#if defined( USE_NORMALGLOSSMAP ) || defined( USE_NORMALMAP )", "vec4 normalGloss = texture2D( normalMap, uvCoord );", "#endif", XG.DeferredShaderChunk.normalsFragment, XG.DeferredShaderChunk.colorsFragment, "float shininessLo = fract( shininess / 256.0 );", "float shininessHi = floor( shininess / 256.0 ) / 256.0;", "gl_FragData[ 0 ] = vec4( diffuseColor.rgb, shininessLo );", "gl_FragData[ 1 ] = vec4( specularColor.rgb, shininessHi );", "gl_FragData[ 2 ] = vec4( wrapRGB.rgb, wrapAround + 0.5 );", "gl_FragData[ 3 ] = vec4( normal.xyz, lightMapIntensity );", "#ifndef TEXTURE_DEPTH", "gl_FragData[ 4 ] = vec4( packDepth( clipPos.z / clipPos.w ) );", "#endif", "}"].join("\n"),
        vertexShader: [XG.ShaderChunk.map_pars_vertex, XG.ShaderChunk.color_pars_vertex, XG.ShaderChunk.morphtarget_pars_vertex, XG.ShaderChunk.skinning_pars_vertex, XG.ShaderChunk.particle_pars_vertex, "#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( USE_NORMALGLOSSMAP )", "varying vec3 vViewPosition;", "#endif", "varying vec3 normalView;", "#ifndef TEXTURE_DEPTH", "varying vec4 clipPos;", "#endif", "void main() {", XG.ShaderChunk.map_vertex, XG.ShaderChunk.morphnormal_vertex, XG.ShaderChunk.skinbase_vertex, XG.ShaderChunk.skinnormal_vertex, XG.ShaderChunk.defaultnormal_vertex, XG.ShaderChunk.morphtarget_vertex, XG.ShaderChunk.skinning_vertex, XG.ShaderChunk.default_vertex, XG.ShaderChunk.particle_vertex, "normalView = normalize( normalMatrix * objectNormal );", "#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( USE_NORMALGLOSSMAP )", "vViewPosition = mvPosition.xyz;", "#endif", "#ifdef USE_COLOR", "vColor = color;", "#endif", "#ifndef TEXTURE_DEPTH", "clipPos = gl_Position;", "#endif", "}"].join("\n")
    },
    XG.DeferredShaders.color = {
        uniforms: XG.UniformsUtils.merge([XG.UniformsLib.common, XG.UniformsLib.particle, {
            diffuse: {
                type: "v4",
                value: new XG.Vector4(1, 1, 1, 1)
            },
            specular: {
                type: "v4",
                value: new XG.Vector4(.1, .1, .1, 30)
            },
            wrapRGB: {
                type: "v3",
                value: new XG.Vector3(1, 1, 1)
            },
            glossMap: {
                type: "t",
                value: null
            },
            specularMap: {
                type: "t",
                value: null
            },
            normalMap: {
                type: "t",
                value: null
            },
            bumpMap: {
                type: "t",
                value: null
            },
            samplerNormalDepth: {
                type: "t",
                value: null,
                shared: !0
            },
            viewSize: {
                type: "v2",
                value: new XG.Vector2(800, 600),
                shared: !0
            },
            parallaxScale: {
                type: "f",
                value: 1
            }
        }]),
        fragmentShader: ["uniform vec4 diffuse;", "uniform vec4 specular;", "uniform vec3 wrapRGB;", XG.ShaderChunk.color_pars_fragment, XG.ShaderChunk.map_pars_fragment, XG.ShaderChunk.lightmap_pars_fragment, "#ifdef USE_NORMALGLOSSMAP", "uniform sampler2D normalMap;", "#endif", "#if defined( USE_PARALLAX ) && defined( USE_BUMPMAP )", "uniform sampler2D bumpMap;", "varying vec3 normalView;", "varying vec3 vViewPosition;", "#endif", XG.ShaderChunk.glossmap_pars_fragment, XG.ShaderChunk.specularmap_pars_fragment, XG.ShaderChunk.parallax_pars_fragment, XG.DeferredShaderChunk.packFloat, "void main() {", "#if !defined( PARTICLE ) && ( defined( USE_MAP ) || defined( USE_LIGHTMAP ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined ( USE_NORMALGLOSSMAP ) || defined ( USE_GLOSSMAP ) || defined( USE_SPECULARMAP ) )", "vec2 uvCoord = vUv;", "#endif", "#if defined( USE_PARALLAX ) && defined( USE_BUMPMAP )", "vec3 normal = normalize( normalView );", "vec3 eyeVector = normalize( -vViewPosition );", "#endif", XG.ShaderChunk.parallax_fragment, "#ifdef USE_NORMALGLOSSMAP", "vec4 normalGloss = texture2D( normalMap, uvCoord );", "#endif", XG.DeferredShaderChunk.colorsFragment, "float compressedDiffuse = vec3_to_float( diffuseColor.rgb );", "float compressedSpecular = vec3_to_float( specularColor.rgb );", "float compressedWrapRGB = vec3_to_float( wrapRGB.rgb );", "float wrapAroundShininessOcclusion = wrapAround * vec21_to_float( shininess, lightMapIntensity );", "gl_FragColor = vec4( compressedDiffuse, compressedSpecular, wrapAroundShininessOcclusion, compressedWrapRGB );", "}"].join("\n"),
        vertexShader: [XG.ShaderChunk.map_pars_vertex, XG.ShaderChunk.color_pars_vertex, XG.ShaderChunk.morphtarget_pars_vertex, XG.ShaderChunk.skinning_pars_vertex, XG.ShaderChunk.particle_pars_vertex, "#if defined( USE_PARALLAX ) && defined( USE_BUMPMAP )", "varying vec3 normalView;", "varying vec3 vViewPosition;", "#endif", "void main() {", XG.ShaderChunk.map_vertex, XG.ShaderChunk.morphnormal_vertex, XG.ShaderChunk.skinbase_vertex, XG.ShaderChunk.skinnormal_vertex, XG.ShaderChunk.defaultnormal_vertex, XG.ShaderChunk.morphtarget_vertex, XG.ShaderChunk.skinning_vertex, XG.ShaderChunk.default_vertex, XG.ShaderChunk.particle_vertex, "#if defined( USE_PARALLAX ) && defined( USE_BUMPMAP )", "normalView = normalize( normalMatrix * objectNormal );", "vViewPosition = mvPosition.xyz;", "#endif", "#ifdef USE_COLOR", "vColor = color;", "#endif", "}"].join("\n")
    },
    XG.DeferredShaders.normalDepth = {
        uniforms: XG.UniformsUtils.merge([XG.UniformsLib.particle, XG.UniformsLib.bump, XG.UniformsLib.normalmap, {
            alphaMap: {
                type: "t",
                value: null
            },
            detailRepeatScale: {
                type: "v3",
                value: new XG.Vector3(1, 1, 1)
            },
            offsetRepeat: {
                type: "v4",
                value: new XG.Vector4(0, 0, 1, 1)
            },
            parallaxScale: {
                type: "f",
                value: 1
            }
        }]),
        fragmentShader: ["#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( USE_NORMALGLOSSMAP ) || defined( ALPHATEST )", "varying vec2 vUv;", "#endif", "#ifdef ALPHATEST", "uniform sampler2D alphaMap;", "#endif", XG.DeferredShaderChunk.normalsParsFragment, XG.ShaderChunk.parallax_pars_fragment, "varying vec4 clipPos;", "void main() {", "#if !defined( PARTICLE ) && ( defined( USE_MAP ) || defined( USE_LIGHTMAP ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined ( USE_NORMALGLOSSMAP ) || defined ( USE_GLOSSMAP ) || defined( USE_SPECULARMAP ) || defined( ALPHATEST ) )", "vec2 uvCoord = vUv;", "#endif", "vec3 normal = normalize( normalView );", "#if defined( USE_BUMPMAP ) && defined( USE_PARALLAX )", "vec3 eyeVector = normalize( -vViewPosition );", "#endif", XG.ShaderChunk.parallax_fragment, "#ifdef ALPHATEST", "vec2 textureCoord;", "#ifdef PARTICLE", "textureCoord = vec2( gl_PointCoord.x, 1.0 - gl_PointCoord.y );", "#else", "textureCoord = uvCoord;", "#endif", "float alphaValue = texture2D( alphaMap, textureCoord ).a;", "if ( alphaValue < ALPHATEST ) discard;", "#endif", "#if defined( USE_NORMALMAP ) || defined( USE_NORMALGLOSSMAP )", "vec4 normalGloss = texture2D( normalMap, uvCoord );", "#endif", XG.DeferredShaderChunk.normalsFragment, "gl_FragColor = vec4( normal, clipPos.z / clipPos.w );", "}"].join("\n"),
        vertexShader: ["varying vec3 normalView;", "varying vec4 clipPos;", "#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( USE_NORMALGLOSSMAP ) || defined( ALPHATEST )", "varying vec2 vUv;", "uniform vec4 offsetRepeat;", "#endif", "#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( USE_NORMALGLOSSMAP )", "varying vec3 vViewPosition;", "#endif", XG.ShaderChunk.morphtarget_pars_vertex, XG.ShaderChunk.skinning_pars_vertex, XG.ShaderChunk.particle_pars_vertex, "void main() {", XG.ShaderChunk.morphnormal_vertex, XG.ShaderChunk.skinbase_vertex, XG.ShaderChunk.skinnormal_vertex, XG.ShaderChunk.defaultnormal_vertex, XG.ShaderChunk.morphtarget_vertex, XG.ShaderChunk.skinning_vertex, XG.ShaderChunk.default_vertex, XG.ShaderChunk.particle_vertex, "normalView = normalize( normalMatrix * objectNormal );", "#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( USE_NORMALGLOSSMAP ) || defined( ALPHATEST )", "vUv = uv * offsetRepeat.zw + offsetRepeat.xy;", "#endif", "#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( USE_NORMALGLOSSMAP )", "vViewPosition = mvPosition.xyz;", "#endif", "clipPos = gl_Position;", "}"].join("\n")
    },
    XG.DeferredShaders.depth = {
        uniforms: XG.UniformsUtils.merge([XG.UniformsLib.particle, {
            slopeScale: {
                type: "f",
                value: 2,
                shared: !0
            },
            slopeBias: {
                type: "f",
                value: 0,
                shared: !0
            },
            slopeMax: {
                type: "f",
                value: .001,
                shared: !0
            },
            depthTextureBias: {
                type: "f",
                value: 5e-4,
                shared: !0
            },
            alphaMap: {
                type: "t",
                value: null
            },
            offsetRepeat: {
                type: "v4",
                value: new XG.Vector4(0, 0, 1, 1)
            }
        }]),
        fragmentShader: ["#ifdef ALPHATEST", "uniform sampler2D alphaMap;", "varying vec2 vUv;", "#endif", "#ifndef DEPTH_TEXTURES", "#ifdef SLOPE_DEPTH_BIAS", "uniform float slopeScale;", "uniform float slopeBias;", "uniform float slopeMax;", "#endif", "varying vec4 clipPos;", "#endif", "void main() {", "#ifdef ALPHATEST", "float alphaValue = texture2D( alphaMap, vUv ).a;", "if ( alphaValue < ALPHATEST ) discard;", "#endif", "#ifndef DEPTH_TEXTURES", "float depth = clipPos.z / clipPos.w;", "#ifdef SLOPE_DEPTH_BIAS", "float dx = dFdx( depth );", "float dy = dFdy( depth );", "float m = max( abs(dx), abs(dy) );", "m = min( m, slopeMax );", "gl_FragColor.x = depth + m * slopeScale + slopeBias;", "#else", "gl_FragColor.x = depth;", "#endif", "#endif", "}"].join("\n"),
        vertexShader: ["#ifdef ALPHATEST", "varying vec2 vUv;", "uniform vec4 offsetRepeat;", "#endif", "#ifdef DEPTH_TEXTURES", "uniform float depthTextureBias;", "#else", "varying vec4 clipPos;", "#endif", XG.ShaderChunk.morphtarget_pars_vertex, XG.ShaderChunk.skinning_pars_vertex, XG.ShaderChunk.particle_pars_vertex, "void main() {", XG.ShaderChunk.skinbase_vertex, XG.ShaderChunk.morphtarget_vertex, XG.ShaderChunk.skinning_vertex, XG.ShaderChunk.default_vertex, XG.ShaderChunk.particle_vertex, "#ifndef DEPTH_TEXTURES", "clipPos = gl_Position;", "#else", "gl_Position.z += depthTextureBias;", "#endif", "#ifdef ALPHATEST", "vUv = uv * offsetRepeat.zw + offsetRepeat.xy;", "#endif", "}"].join("\n")
    },
    XG.DeferredShaders.pointLight = {
        uniforms: XG.UniformsUtils.merge([XG.DeferredUniformsLib.gbuffers, XG.DeferredUniformsLib.multiShadowMaps, {
            matProjInverse: {
                type: "m4",
                value: new XG.Matrix4,
                shared: !0
            },
            lightPositionVS: {
                type: "v3",
                value: new XG.Vector3(0, 0, 0)
            },
            lightColor: {
                type: "c",
                value: new XG.Color(0)
            },
            lightIntensity: {
                type: "f",
                value: 1
            },
            lightDistance: {
                type: "f",
                value: 1
            }
        }]),
        fragmentShader: ["uniform float lightDistance;", "uniform float lightIntensity;", "uniform vec3 lightColor;", "uniform vec3 lightPositionVS;", "uniform mat4 matProjInverse;", XG.DeferredShaderChunk.multiShadowMapsUniforms, XG.DeferredShaderChunk.gbuffersUniforms, XG.DeferredShaderChunk.unpackFloat, XG.DeferredShaderChunk.shadowMapPCF, XG.DeferredShaderChunk.shadowMapPCFSoft, XG.DeferredShaderChunk.geometryFactor, XG.DeferredShaderChunk.specularBRDF, "void main() {", XG.DeferredShaderChunk.computeVertexPositionVS, "vec3 lightVector = lightPositionVS - vertexPositionVS.xyz;", "float distance = length( lightVector );", "if ( distance > lightDistance ) discard;", XG.DeferredShaderChunk.computeNormal, XG.DeferredShaderChunk.unpackColorMap, "lightVector = lightVector / distance;", XG.DeferredShaderChunk.computeDiffuse, XG.DeferredShaderChunk.computeSpecular, "diffuse -= diffuse * fresnel;", "const float cutoff = 0.3;", "float denom = distance / lightDistance + 1.0;", "float attenuation = 1.0 / ( denom * denom );", "attenuation = ( attenuation - cutoff ) / ( 1.0 - cutoff );", "attenuation = max( attenuation, 0.0 );", "attenuation *= attenuation;", "float occlusion = 1.0;", "#ifdef USE_SHADOWMAP", "for ( int i = 0; i < SHADOWMAP_COUNT; i ++ ) {", XG.DeferredShaderChunk.shadowPrep, "if ( inFrustum && posLightCS.z >= 0.0 ) {", XG.DeferredShaderChunk.shadowCheck, "#ifndef OSX_HACK", "break;", "#endif", "}", "}", "#endif", "attenuation *= occlusion;", XG.DeferredShaderChunk.combine, "}"].join("\n"),
        vertexShader: XG.ShaderChunk.vertexShaderGeometry
    },
    XG.DeferredShaders.sphereLight = {
        uniforms: XG.UniformsUtils.merge([XG.DeferredUniformsLib.gbuffers, XG.DeferredUniformsLib.multiShadowMaps, {
            matProjInverse: {
                type: "m4",
                value: new XG.Matrix4,
                shared: !0
            },
            lightPositionVS: {
                type: "v3",
                value: new XG.Vector3(0, 0, 0)
            },
            lightColor: {
                type: "c",
                value: new XG.Color(0)
            },
            lightIntensity: {
                type: "f",
                value: 1
            },
            lightDistance: {
                type: "f",
                value: 1
            },
            lightRadius: {
                type: "f",
                value: 1
            }
        }]),
        fragmentShader: ["uniform float lightRadius;", "uniform float lightDistance;", "uniform float lightIntensity;", "uniform vec3 lightColor;", "uniform vec3 lightPositionVS;", "uniform mat4 matProjInverse;", XG.DeferredShaderChunk.multiShadowMapsUniforms, XG.DeferredShaderChunk.gbuffersUniforms, XG.DeferredShaderChunk.unpackFloat, XG.DeferredShaderChunk.shadowMapPCF, XG.DeferredShaderChunk.shadowMapPCFSoft, XG.DeferredShaderChunk.geometryFactor, XG.DeferredShaderChunk.specularBRDF, "void main() {", XG.DeferredShaderChunk.computeVertexPositionVS, "vec3 lightVectorFull = lightPositionVS - vertexPositionVS.xyz;", "float distance = length( lightVectorFull );", "if ( distance > lightDistance ) discard;", XG.DeferredShaderChunk.computeNormal, XG.DeferredShaderChunk.unpackColorMap, "vec3 lightVector = lightVectorFull / distance;", XG.DeferredShaderChunk.computeDiffuse, "vec3 eye = normalize( -vertexPositionVS.xyz );", "vec3 reflectVS = reflect( eye, normal );", "vec3 centerToRay = lightVectorFull - dot( lightVectorFull, reflectVS ) * reflectVS;", "vec3 closestPoint = lightVectorFull - centerToRay * saturate( lightRadius / length( centerToRay ) );", "lightVector = normalize( closestPoint );", "dotLN = max( dot( lightVector, normal ), 0.0 );", XG.DeferredShaderChunk.computeSpecular, "float alpha = roughness * roughness;", "float alphaPrime = saturate( alpha + 0.5 * saturate( lightRadius / distance ) );", "float sphereNormalization = alpha / alphaPrime;", "sphereNormalization *= sphereNormalization;", "specular *= sphereNormalization;", "diffuse -= diffuse * fresnel;", "const float cutoff = 0.3;", "float denom = distance / lightDistance + 1.0;", "float attenuation = 1.0 / ( denom * denom );", "attenuation = ( attenuation - cutoff ) / ( 1.0 - cutoff );", "attenuation = max( attenuation, 0.0 );", "attenuation *= attenuation;", "float occlusion = 1.0;", "#ifdef USE_SHADOWMAP", "for ( int i = 0; i < SHADOWMAP_COUNT; i ++ ) {", XG.DeferredShaderChunk.shadowPrep, "if ( inFrustum && posLightCS.z >= 0.0 ) {", XG.DeferredShaderChunk.shadowCheck, "#ifndef OSX_HACK", "break;", "#endif", "}", "}", "#endif", "attenuation *= occlusion;", XG.DeferredShaderChunk.combine, "}"].join("\n"),
        vertexShader: XG.ShaderChunk.vertexShaderGeometry
    },
    XG.DeferredShaders.tubeLight = {
        uniforms: XG.UniformsUtils.merge([XG.DeferredUniformsLib.gbuffers, {
            matProj: {
                type: "m4",
                value: new XG.Matrix4,
                shared: !0
            },
            matProjInverse: {
                type: "m4",
                value: new XG.Matrix4,
                shared: !0
            },
            lightPosition0VS: {
                type: "v3",
                value: new XG.Vector3(0, -1, 0)
            },
            lightPosition1VS: {
                type: "v3",
                value: new XG.Vector3(0, 1, 0)
            },
            lightColor: {
                type: "c",
                value: new XG.Color(0)
            },
            lightIntensity: {
                type: "f",
                value: 1
            },
            lightDistance: {
                type: "f",
                value: 1
            },
            lightRadius: {
                type: "f",
                value: 1
            }
        }]),
        fragmentShader: ["uniform float lightRadius;", "uniform float lightDistance;", "uniform float lightIntensity;", "uniform vec3 lightColor;", "uniform vec3 lightPosition0VS;", "uniform vec3 lightPosition1VS;", "uniform mat4 matProjInverse;", XG.DeferredShaderChunk.multiShadowMapsUniforms, XG.DeferredShaderChunk.gbuffersUniforms, XG.DeferredShaderChunk.unpackFloat, XG.DeferredShaderChunk.geometryFactor, XG.DeferredShaderChunk.specularBRDF, XG.DeferredShaderChunk.directionalOcclusion, "void main() {", XG.DeferredShaderChunk.computeVertexPositionVS, XG.DeferredShaderChunk.computeNormal, XG.DeferredShaderChunk.unpackColorMap, "vec3 lightVector0 = lightPosition0VS - vertexPositionVS.xyz;", "vec3 lightVector1 = lightPosition1VS - vertexPositionVS.xyz;", "float length0 = length( lightVector0 );", "float length1 = length( lightVector1 );", "float a = saturate( 0.5 * ( dot( normal, lightVector0 ) / length0 + dot( normal, lightVector1 ) / length1 ) );", "float b = ( length0 * length1 + dot( lightVector0, lightVector1 ) ) * 0.5 + 1.0;", "float dotLN = a;", "vec3 diffuse = vec3( dotLN );", "vec3 eye = normalize( -vertexPositionVS.xyz );", "vec3 reflectVS = reflect( eye, normal );", "vec3 lightVectorD = lightVector1 - lightVector0;", "float lengthD = length( lightVectorD );", "float dotRD = dot( reflectVS, lightVectorD );", "float ta = dot( reflectVS, lightVector0 ) * dotRD - dot( lightVector0, lightVectorD );", "float tb = lengthD * lengthD - dotRD * dotRD;", "float t = ta / tb;", "vec3 closestPoint = lightVector0 + saturate( t ) * lightVectorD;", "vec3 lightVectorClosest = closestPoint;", "vec3 centerToRay = lightVectorClosest - dot( lightVectorClosest, reflectVS ) * reflectVS;", "closestPoint = lightVectorClosest - centerToRay * saturate( lightRadius / length( centerToRay ) );", "vec3 lightVector = normalize( closestPoint );", XG.DeferredShaderChunk.computeSpecular, "vec3 lightVectorFull = ( lightPosition0VS + lightPosition1VS ) * 0.5 - vertexPositionVS.xyz;", "float distance = length( lightVectorFull );", "float alpha = roughness * roughness;", "float alphaPrime = saturate( alpha + 0.5 * saturate( lightRadius / distance ) );", "float sphereNormalization = alpha / alphaPrime;", "sphereNormalization *= sphereNormalization;", "float alphaPrimeLine = saturate( alpha + 0.5 * saturate( lengthD / distance ) );", "float lineNormalization = alpha / alphaPrimeLine;", "specular *= sphereNormalization;", "specular *= lineNormalization;", "diffuse -= diffuse * fresnel;", "#ifdef OCCLUSION_ENABLED", "const float occlusionScale = 0.9;", "vec2 r = rand( texCoord ) + 0.1;", "float occlusionDistanceC = occlusionScale * r.x;", "float occlusionDistance0 = occlusionScale * r.y;", "float occlusionDistance1 = occlusionScale * rand( texCoord + 0.01 ).y + 0.1;", "float occlusionC = checkOcclusion( vertexPositionVS.xyz + occlusionDistanceC * lightVector );", "float occlusion0 = checkOcclusion( vertexPositionVS.xyz + occlusionDistance0 * lightVector0 / length0 );", "float occlusion1 = checkOcclusion( vertexPositionVS.xyz + occlusionDistance1 * lightVector1 / length1 );", "float occlusion = ( 0.5 * occlusionC + 0.25 * occlusion0 + 0.25 * occlusion1 );", "#else", "float occlusion = 1.0;", "#endif", "float attenuation = 1.0 / b;", "attenuation *= occlusion;", XG.DeferredShaderChunk.combine, "}"].join("\n"),
        vertexShader: XG.ShaderChunk.vertexShaderFullscreenTriangle
    },
    XG.DeferredShaders.spotLight = {
        uniforms: XG.UniformsUtils.merge([XG.DeferredUniformsLib.gbuffers, XG.DeferredUniformsLib.projectedTexture, {
            matProjInverse: {
                type: "m4",
                value: new XG.Matrix4,
                shared: !0
            },
            lightPositionVS: {
                type: "v3",
                value: new XG.Vector3(0, 1, 0)
            },
            lightDirectionVS: {
                type: "v3",
                value: new XG.Vector3(0, 1, 0)
            },
            lightColor: {
                type: "c",
                value: new XG.Color(0)
            },
            lightIntensity: {
                type: "f",
                value: 1
            },
            lightDistance: {
                type: "f",
                value: 1
            },
            lightAngleCos: {
                type: "f",
                value: 1
            },
            matShadow: {
                type: "m4",
                value: new XG.Matrix4
            },
            samplerShadowMap: {
                type: "t",
                value: null
            },
            shadowMapSize: {
                type: "v2",
                value: new XG.Vector2(512, 512)
            },
            shadowDarkness: {
                type: "f",
                value: .5
            },
            shadowBias: {
                type: "f",
                value: 0
            }
        }]),
        fragmentShader: ["uniform vec3 lightPositionVS;", "uniform vec3 lightDirectionVS;", "uniform vec3 lightColor;", "uniform float lightIntensity;", "uniform float lightAngleCos;", "uniform mat4 matProjInverse;", "#ifdef USE_SHADOWMAP", "uniform mat4 matShadow;", "uniform sampler2D samplerShadowMap;", "uniform float shadowBias;", "uniform float shadowDarkness;", "uniform vec2 shadowMapSize;", "#endif", XG.DeferredShaderChunk.gbuffersUniforms, XG.DeferredShaderChunk.projectedTextureUniforms, XG.DeferredShaderChunk.unpackFloat, XG.DeferredShaderChunk.shadowMapPCF, XG.DeferredShaderChunk.shadowMapPCFSoft, XG.DeferredShaderChunk.geometryFactor, XG.DeferredShaderChunk.specularBRDF, "void main() {", XG.DeferredShaderChunk.computeVertexPositionVS, XG.DeferredShaderChunk.computeNormal, XG.DeferredShaderChunk.unpackColorMap, "vec3 lightVector = normalize( lightPositionVS.xyz - vertexPositionVS.xyz );", "float rho = dot( lightDirectionVS, lightVector );", "if ( rho <= lightAngleCos ) discard;", "float theta = lightAngleCos + 0.0001;", "float phi = lightAngleCos + 0.05;", "const float falloff = 4.0;", "float spot = 0.0;", "if ( rho >= phi ) {", "spot = 1.0;", "} else if ( rho <= theta ) {", "spot = 0.0;", "} else { ", "spot = pow( ( rho - theta ) / ( phi - theta ), falloff );", "}", XG.DeferredShaderChunk.computeDiffuse, XG.DeferredShaderChunk.computeSpecular, "diffuse *= spot;", "specular *= spot;", "diffuse -= diffuse * fresnel;", "float occlusion = 1.0;", "#ifdef USE_SHADOWMAP", "vec4 posLightCS = matShadow * vertexPositionVS;", "vec2 shadowCoord = ( posLightCS.xy / posLightCS.w ) * 0.5 + 0.5;", "float vertexDepth = posLightCS.z / posLightCS.w;", "#if defined( DEPTH_TEXTURES )", "vertexDepth = vertexDepth * 0.5 + 0.5;", "#endif", "#if !defined( SLOPE_DEPTH_BIAS )", "vertexDepth -= shadowBias;", "#endif", "#if defined( SHADOWMAP_TYPE_PCF )", "float shadowValue = sampleShadowPCF( samplerShadowMap, shadowMapSize, shadowCoord, vertexDepth );", "#elif defined( SHADOWMAP_TYPE_PCF_SOFT )", "float shadowValue = sampleShadowPCFSoft( samplerShadowMap, shadowMapSize, shadowCoord, vertexDepth );", "#elif defined( SHADOWMAP_TYPE_PCF_SOFT_HQ )", "float xPixelOffset = 2.0 / shadowMapSize.x;", "float yPixelOffset = 2.0 / shadowMapSize.y;", "float shadowValue0 = sampleShadowPCFSoft( samplerShadowMap, shadowMapSize, shadowCoord + vec2( -xPixelOffset, 0.0 ), vertexDepth );", "float shadowValue1 = sampleShadowPCFSoft( samplerShadowMap, shadowMapSize, shadowCoord + vec2(  xPixelOffset, 0.0 ), vertexDepth );", "float shadowValue2 = sampleShadowPCFSoft( samplerShadowMap, shadowMapSize, shadowCoord + vec2( 0.0, -yPixelOffset ), vertexDepth );", "float shadowValue3 = sampleShadowPCFSoft( samplerShadowMap, shadowMapSize, shadowCoord + vec2( 0.0,  yPixelOffset ), vertexDepth );", "float shadowValue = ( shadowValue0 + shadowValue1 + shadowValue2 + shadowValue3 ) * 0.25;", "#else", "float shadowDepth = texture2D( samplerShadowMap, shadowCoord ).x;", "float shadowValue = float( vertexDepth > shadowDepth );", "#endif", "occlusion = 1.0 - shadowDarkness * shadowValue;", "#endif", "#ifdef PROJECTED_TEXTURE", "vec4 posTextureCS = matTexture * vertexPositionVS;", "#ifdef PROJECTED_SHADOW", "vec2 textureCoord = ( posTextureCS.xy / posTextureCS.w ) * 0.5 + 0.5;", "bvec4 inTexFrustumVec = bvec4 ( textureCoord.x >= 0.0, textureCoord.x <= 1.0, textureCoord.y >= 0.0, textureCoord.y <= 1.0 );", "bool inTexFrustum = all( inTexFrustumVec );", "if ( inTexFrustum ) {", "vec4 textureColor = texture2DProj( samplerTexture, posTextureCS, textureBias );", "float translucency = 1.0 - textureColor.r * shadowDarkness;", "occlusion = min( occlusion, translucency );", "}", "#else", "vec4 textureColor = texture2DProj( samplerTexture, posTextureCS );", "textureColor.xyz *= textureColor.xyz;", "diffuse *= textureColor.xyz;", "specular *= textureColor.xyz;", "#endif", "#endif", "float attenuation = occlusion;", XG.DeferredShaderChunk.combine, "}"].join("\n"),
        vertexShader: XG.ShaderChunk.vertexShaderFullscreenTriangle
    },
    XG.DeferredShaders.directionalLight = {
        uniforms: XG.UniformsUtils.merge([XG.DeferredUniformsLib.gbuffers, XG.DeferredUniformsLib.multiShadowMaps, XG.DeferredUniformsLib.projectedTexture, {
            matProjInverse: {
                type: "m4",
                value: new XG.Matrix4,
                shared: !0
            },
            lightDirectionVS: {
                type: "v3",
                value: new XG.Vector3(0, 1, 0)
            },
            lightColor: {
                type: "c",
                value: new XG.Color(0)
            },
            lightIntensity: {
                type: "f",
                value: 1
            }
        }]),
        fragmentShader: ["uniform float lightIntensity;", "uniform vec3 lightColor;", "uniform vec3 lightDirectionVS;", "uniform mat4 matProjInverse;", XG.DeferredShaderChunk.multiShadowMapsUniforms, XG.DeferredShaderChunk.gbuffersUniforms, XG.DeferredShaderChunk.projectedTextureUniforms, XG.DeferredShaderChunk.unpackFloat, XG.DeferredShaderChunk.shadowMapPCF, XG.DeferredShaderChunk.shadowMapPCFSoft, XG.DeferredShaderChunk.geometryFactor, XG.DeferredShaderChunk.specularBRDF, "void main() {", XG.DeferredShaderChunk.computeVertexPositionVS, XG.DeferredShaderChunk.computeNormal, XG.DeferredShaderChunk.unpackColorMap, "vec3 lightVector = lightDirectionVS;", XG.DeferredShaderChunk.computeDiffuse, XG.DeferredShaderChunk.computeSpecular, XG.DeferredShaderChunk.directionalShadows, XG.DeferredShaderChunk.directionalProjectedTexture, "diffuse -= diffuse * fresnel;", "float attenuation = occlusion;", XG.DeferredShaderChunk.combine, "#ifdef SHADOWMAP_DEBUG", "gl_FragColor.xyz *= debugColor;", "#endif", "}"].join("\n"),
        vertexShader: XG.ShaderChunk.vertexShaderFullscreenTriangle
    },
    XG.DeferredShaders.hemisphereLight = {
        uniforms: XG.UniformsUtils.merge([XG.DeferredUniformsLib.gbuffers, {
            matProjInverse: {
                type: "m4",
                value: new XG.Matrix4,
                shared: !0
            },
            lightDirectionVS: {
                type: "v3",
                value: new XG.Vector3(0, 1, 0)
            },
            lightColorSky: {
                type: "c",
                value: new XG.Color(0)
            },
            lightColorGround: {
                type: "c",
                value: new XG.Color(0)
            },
            lightIntensity: {
                type: "f",
                value: 1
            },
            samplerSSAO: {
                type: "t",
                value: null
            }
        }]),
        fragmentShader: ["uniform float lightIntensity;", "uniform vec3 lightColorSky;", "uniform vec3 lightColorGround;", "uniform vec3 lightDirectionVS;", "uniform mat4 matProjInverse;", "#ifdef USE_SSAO", "uniform sampler2D samplerSSAO;", "#endif", XG.DeferredShaderChunk.gbuffersUniforms, XG.DeferredShaderChunk.unpackFloat, XG.DeferredShaderChunk.environmentBRDF, "void main() {", XG.DeferredShaderChunk.computeVertexPositionVS, XG.DeferredShaderChunk.computeNormal, XG.DeferredShaderChunk.unpackColorMap, "vec3 lightVectorHemi = lightDirectionVS;", "float lightIntensityHemi = lightIntensity;", "vec3 eyeVector = normalize( -vertexPositionVS.xyz );", "vec3 halfVector = normalize( lightVectorHemi + eyeVector );", XG.DeferredShaderChunk.hemiTerm, "gl_FragColor = vec4( hemiTerm, 1.0 );", "}"].join("\n"),
        vertexShader: XG.ShaderChunk.vertexShaderFullscreenTriangle
    },
    XG.DeferredShaders.dayLight = {
        uniforms: XG.UniformsUtils.merge([XG.DeferredUniformsLib.gbuffers, XG.DeferredUniformsLib.multiShadowMaps, XG.DeferredUniformsLib.projectedTexture, {
            matProjInverse: {
                type: "m4",
                value: new XG.Matrix4,
                shared: !0
            },
            lightDirectionVSSun: {
                type: "v3",
                value: new XG.Vector3(0, 1, 0)
            },
            lightDirectionVSHemi: {
                type: "v3",
                value: new XG.Vector3(0, 1, 0)
            },
            lightColorSun: {
                type: "c",
                value: new XG.Color(0)
            },
            lightColorSky: {
                type: "c",
                value: new XG.Color(0)
            },
            lightColorGround: {
                type: "c",
                value: new XG.Color(0)
            },
            lightIntensitySun: {
                type: "f",
                value: 1
            },
            lightIntensityHemi: {
                type: "f",
                value: 1
            },
            samplerSSAO: {
                type: "t",
                value: null
            }
        }]),
        fragmentShader: ["uniform float lightIntensitySun;", "uniform float lightIntensityHemi;", "uniform vec3 lightColorSun;", "uniform vec3 lightColorSky;", "uniform vec3 lightColorGround;", "uniform vec3 lightDirectionVSSun;", "uniform vec3 lightDirectionVSHemi;", "uniform mat4 matProjInverse;", "#ifdef USE_SSAO", "uniform sampler2D samplerSSAO;", "#endif", XG.DeferredShaderChunk.multiShadowMapsUniforms, XG.DeferredShaderChunk.gbuffersUniforms, XG.DeferredShaderChunk.projectedTextureUniforms, XG.DeferredShaderChunk.unpackFloat, XG.DeferredShaderChunk.shadowMapPCF, XG.DeferredShaderChunk.shadowMapPCFSoft, XG.DeferredShaderChunk.geometryFactor, XG.DeferredShaderChunk.specularBRDF, XG.DeferredShaderChunk.environmentBRDF, "void main() {", XG.DeferredShaderChunk.computeVertexPositionVS, XG.DeferredShaderChunk.computeNormal, XG.DeferredShaderChunk.unpackColorMap, "vec3 lightVector = lightDirectionVSSun;", XG.DeferredShaderChunk.computeDiffuse, XG.DeferredShaderChunk.computeSpecular, XG.DeferredShaderChunk.directionalShadows, XG.DeferredShaderChunk.directionalProjectedTexture, "diffuse -= diffuse * fresnel;", "vec3 directionalTerm = ( occlusion * lightIntensitySun ) * lightColorSun * ( albedo * diffuse + specular );", "vec3 lightVectorHemi = lightDirectionVSHemi;", XG.DeferredShaderChunk.hemiTerm, "gl_FragColor = vec4( directionalTerm + hemiTerm, 1.0 );", "#ifdef SHADOWMAP_DEBUG", "gl_FragColor.xyz *= debugColor;", "#endif", "}"].join("\n"),
        vertexShader: XG.ShaderChunk.vertexShaderFullscreenTriangle
    },
    XG.DeferredShaders.dayLightCube = {
        uniforms: XG.UniformsUtils.merge([XG.DeferredUniformsLib.gbuffers, XG.DeferredUniformsLib.multiShadowMaps, XG.DeferredUniformsLib.projectedTexture, {
            matProjInverse: {
                type: "m4",
                value: new XG.Matrix4,
                shared: !0
            },
            lightDirectionVSSun: {
                type: "v3",
                value: new XG.Vector3(0, 1, 0)
            },
            lightColorSun: {
                type: "c",
                value: new XG.Color(0)
            },
            lightIntensitySun: {
                type: "f",
                value: 1
            },
            lightIntensityAmbient: {
                type: "f",
                value: 1
            },
            matViewInverse: {
                type: "m4",
                value: new XG.Matrix4,
                shared: !0
            },
            samplerSpecular: {
                type: "t",
                value: null
            },
            samplerDiffuse: {
                type: "t",
                value: null
            },
            samplerSSAO: {
                type: "t",
                value: null
            },
            maxMipSpecular: {
                type: "f",
                value: 7
            }
        }]),
        fragmentShader: ["uniform float lightIntensitySun;", "uniform float lightIntensityAmbient;", "uniform vec3 lightColorSun;", "uniform vec3 lightDirectionVSSun;", "uniform mat4 matProjInverse;", "uniform mat4 matViewInverse;", "uniform samplerCube samplerSpecular;", "uniform samplerCube samplerDiffuse;", "#ifdef USE_SSAO", "uniform sampler2D samplerSSAO;", "#endif", "uniform float maxMipSpecular;", XG.DeferredShaderChunk.multiShadowMapsUniforms, XG.DeferredShaderChunk.gbuffersUniforms, XG.DeferredShaderChunk.projectedTextureUniforms, XG.DeferredShaderChunk.unpackFloat, XG.DeferredShaderChunk.shadowMapPCF, XG.DeferredShaderChunk.shadowMapPCFSoft, XG.DeferredShaderChunk.geometryFactor, XG.DeferredShaderChunk.specularBRDF, XG.DeferredShaderChunk.environmentBRDF, "void main() {", XG.DeferredShaderChunk.computeVertexPositionVS, XG.DeferredShaderChunk.computeNormal, XG.DeferredShaderChunk.unpackColorMap, "vec3 lightVector = lightDirectionVSSun;", XG.DeferredShaderChunk.computeDiffuse, XG.DeferredShaderChunk.computeSpecular, XG.DeferredShaderChunk.directionalShadows, XG.DeferredShaderChunk.directionalProjectedTexture, "diffuse -= diffuse * fresnel;", "vec3 directionalTerm = ( occlusion * lightIntensitySun ) * lightColorSun * ( albedo * diffuse + specular );", "float gloss = shininess / 8192.0;", "vec3 reflectVS = reflect( -eyeVector, normal );", "vec4 reflectWS = matViewInverse * vec4( reflectVS, 0.0 );", "vec3 cubeCoord = reflectWS.xyz;", "float maxMipLevel = maxMipSpecular - 2.0;", "#ifdef SUPPORTS_TEXTURE_LOD", "float mipLod = max( ( maxMipLevel * ( 1.0 - gloss ) ), 1.5 );", "vec3 cubeColorSpecular = textureCubeLodEXT( samplerSpecular, cubeCoord, mipLod ).rgb;", "cubeColorSpecular *= cubeColorSpecular;", "#else", "const float mipUnit = 255.0 / 16.0;", "#ifdef SPECULAR_MIP_FIX", "float curvature = length( fwidth( cubeCoord ) );", "float mipLevelMinification = mipUnit * textureCube( samplerSpecular, cubeCoord, -curvature ).a;", "float mipLevelMagnification = mipUnit * textureCube( samplerSpecular, cubeCoord, maxMipSpecular - 1.0 - curvature ).a;", "#else", "const float curvature = 0.0;", "float mipLevelMinification = mipUnit * textureCube( samplerSpecular, cubeCoord ).a;", "float mipLevelMagnification = mipUnit * textureCube( samplerSpecular, cubeCoord, maxMipSpecular - 1.0 ).a;", "#endif", "float mipLevel;", "if ( mipLevelMinification == 0.0 ) {", "mipLevel = mipLevelMagnification - ( maxMipSpecular - 1.0 );", "} else {", "mipLevel = mipLevelMinification;", "}", "float mipBias = max( ( maxMipLevel * ( 1.0 - gloss ) ) - mipLevel, 0.0 );", "mipBias -= curvature;", "vec3 cubeColorSpecular = textureCube( samplerSpecular, cubeCoord, mipBias ).rgb;", "cubeColorSpecular *= cubeColorSpecular;", "#endif", "vec4 normalWS = matViewInverse * vec4( normal, 0.0 );", "vec3 cubeColorDiffuse = textureCube( samplerDiffuse, normalWS.xyz ).rgb;", "cubeColorDiffuse *= cubeColorDiffuse;", "vec3 fresnelEnv = EnvironmentBRDF( gloss, dot( eyeVector, normal ), specularColor );", "vec3 imageDiffuse = ( 1.0 - fresnelEnv ) * cubeColorDiffuse;", "vec3 imageSpecular = fresnelEnv * cubeColorSpecular;", "#ifdef USE_SSAO", "float occlusionAmbient = texture2D( samplerSSAO, texCoord ).x;", "#else", "float occlusionAmbient = 1.0;", "#endif", "vec3 imageTerm = lightIntensityAmbient * ( albedo * imageDiffuse + imageSpecular ) * occlusionAmbient * occlusionAmbient * lightMapIntensity;", "gl_FragColor = vec4( directionalTerm + imageTerm, 1.0 );", "#ifdef SHADOWMAP_DEBUG", "gl_FragColor.xyz *= debugColor;", "#endif", "}"].join("\n"),
        vertexShader: XG.ShaderChunk.vertexShaderFullscreenTriangle
    },
    XG.DeferredShaders.areaLight = {
        uniforms: XG.UniformsUtils.merge([XG.DeferredUniformsLib.gbuffers, {
            matProjInverse: {
                type: "m4",
                value: new XG.Matrix4,
                shared: !0
            },
            lightPositionVS: {
                type: "v3",
                value: new XG.Vector3(0, 1, 0)
            },
            lightNormalVS: {
                type: "v3",
                value: new XG.Vector3(0, -1, 0)
            },
            lightRightVS: {
                type: "v3",
                value: new XG.Vector3(1, 0, 0)
            },
            lightUpVS: {
                type: "v3",
                value: new XG.Vector3(1, 0, 0)
            },
            lightColor: {
                type: "c",
                value: new XG.Color(0)
            },
            lightIntensity: {
                type: "f",
                value: 1
            },
            lightWidth: {
                type: "f",
                value: 1
            },
            lightHeight: {
                type: "f",
                value: 1
            },
            constantAttenuation: {
                type: "f",
                value: 1.5
            },
            linearAttenuation: {
                type: "f",
                value: .5
            },
            quadraticAttenuation: {
                type: "f",
                value: .1
            },
            samplerTexture: {
                type: "t",
                value: null
            },
            matShadow: {
                type: "m4",
                value: new XG.Matrix4
            },
            samplerShadowMap: {
                type: "t",
                value: null
            },
            shadowMapSize: {
                type: "v2",
                value: new XG.Vector2(512, 512)
            },
            shadowDarkness: {
                type: "f",
                value: .5
            },
            shadowBias: {
                type: "f",
                value: 0
            }
        }]),
        fragmentShader: ["uniform vec3 lightPositionVS;", "uniform vec3 lightNormalVS;", "uniform vec3 lightRightVS;", "uniform vec3 lightUpVS;", "#ifdef AREA_TEXTURE", "uniform sampler2D samplerTexture;", "#endif", "uniform float lightWidth;", "uniform float lightHeight;", "uniform float constantAttenuation;", "uniform float linearAttenuation;", "uniform float quadraticAttenuation;", "uniform float lightIntensity;", "uniform vec3 lightColor;", "uniform mat4 matProjInverse;", "#ifdef USE_SHADOWMAP", "uniform mat4 matShadow;", "uniform sampler2D samplerShadowMap;", "uniform float shadowBias;", "uniform float shadowDarkness;", "uniform vec2 shadowMapSize;", "#endif", XG.DeferredShaderChunk.gbuffersUniforms, XG.DeferredShaderChunk.unpackFloat, XG.DeferredShaderChunk.shadowMapPCF, XG.DeferredShaderChunk.shadowMapPCFSoft, XG.DeferredShaderChunk.geometryFactor, XG.DeferredShaderChunk.specularBRDF, "vec3 projectOnPlane( vec3 point, vec3 planeCenter, vec3 planeNorm ) {", "return point - dot( point - planeCenter, planeNorm ) * planeNorm;", "}", "bool sideOfPlane( vec3 point, vec3 planeCenter, vec3 planeNorm ) {", "return ( dot( point - planeCenter, planeNorm ) >= 0.0 );", "}", "vec3 linePlaneIntersect( vec3 lp, vec3 lv, vec3 pc, vec3 pn ) {", "return lp + lv * ( dot( pn, pc - lp ) / dot( pn, lv ) );", "}", "float calculateAttenuation( float dist ) {", "return ( 1.0 / ( constantAttenuation + linearAttenuation * dist + quadraticAttenuation * dist * dist ) );", "}", "void main() {", XG.DeferredShaderChunk.computeVertexPositionVS, XG.DeferredShaderChunk.computeNormal, XG.DeferredShaderChunk.unpackColorMap, "float w = lightWidth;", "float h = lightHeight;", "vec3 proj = projectOnPlane( vertexPositionVS.xyz, lightPositionVS, lightNormalVS );", "vec3 dir = proj - lightPositionVS;", "vec2 diagonal = vec2( dot( dir, lightRightVS ), dot( dir, lightUpVS ) );", "vec2 nearest2D = vec2( clamp( diagonal.x, -w, w ), clamp( diagonal.y, -h, h ) );", "vec3 nearestPointInside = lightPositionVS + ( lightRightVS * nearest2D.x + lightUpVS * nearest2D.y );", "vec3 lightDir = normalize( nearestPointInside - vertexPositionVS.xyz );", "float NdotL = max( dot( lightNormalVS, -lightDir ), 0.0 );", "float NdotL2 = max( dot( normal, lightDir ), 0.0 );", "float dotLN = sqrt( NdotL * NdotL2 );", "vec3 diffuse = vec3( dotLN );", "if ( wrapAround < 0.0 && NdotL > 0.0 ) {", "float dotLNHalf = max( 0.25 * dotLN + 0.25, 0.0 );", "diffuse = mix( diffuse, vec3( dotLNHalf ), wrapRGB );", "}", "#ifdef AREA_TEXTURE", "float d = distance( vertexPositionVS.xyz, nearestPointInside );", "vec2 co = ( diagonal.xy + vec2( w, h ) ) / ( 2.0 * vec2( w, h ) );", "co.y = 1.0 - co.y;", "vec3 ve = vertexPositionVS.xyz - lightPositionVS;", "vec4 diff = vec4( 0.0 );", "if ( dot( ve, lightNormalVS ) < 0.0 ) {", "diff = vec4( 0.0 );", "} else {", "float lod = max( pow( d, 0.1 ), 0.0 ) * 5.0;", "vec4 t00 = texture2D( samplerTexture, co, lod );", "vec4 t01 = texture2D( samplerTexture, co, lod + 1.0 );", "diff = mix( t00, t01, 0.5 );", "}", "diffuse *= diff.xyz;", "#endif", "vec3 fresnel = vec3( 0.0 );", "vec3 specular = vec3( 0.0 );", "vec3 eyeVector = normalize( -vertexPositionVS.xyz );", "vec3 R = reflect( eyeVector, normal );", "vec3 E = linePlaneIntersect( vertexPositionVS.xyz, R, lightPositionVS, lightNormalVS );", "float specAngle = dot( R, lightNormalVS );", "if ( dot( vertexPositionVS.xyz - lightPositionVS, lightNormalVS )>=0.0 && specAngle > 0.0 ) {", "vec3 dirSpec = E - lightPositionVS;", "vec2 dirSpec2D = vec2( dot( dirSpec, lightRightVS ), dot( dirSpec, lightUpVS ) );", "vec2 nearestSpec2D = vec2( clamp( dirSpec2D.x, -w, w ), clamp( dirSpec2D.y, -h, h ) );", "vec3 nearestPointInsideSpec = lightPositionVS + ( lightRightVS * nearestSpec2D.x + lightUpVS * nearestSpec2D.y );", "vec3 lightDirSpec = normalize( nearestPointInsideSpec - vertexPositionVS.xyz );", "vec3 halfVectorSpec = normalize( lightDirSpec + eyeVector );", "float dotNormalHalf = max( dot( normal, halfVectorSpec ), 0.0 );", "float dotLH = max( dot( lightDirSpec, halfVectorSpec ), 0.0 );", "float dotLN = max( dot( lightDirSpec, normal ), 0.0 );", "fresnel = specularColor + ( 1.0 - specularColor ) * pow( 1.0 - dotLH, 5.0 );", "#if defined( BRDF_BLINN_PHONG )", "specular = BlinnPhong_Specular( shininess, dotLN, dotNormalHalf, eyeVector, normal ) * ( fresnel * diffuse ) * specAngle;", "#elif defined( BRDF_GGX )", "float roughness = saturate( sqrt( 8.0 / ( shininess + 7.0 ) ) );", "specular = GGX_Specular( roughness, normal, halfVectorSpec, eyeVector, lightDirSpec ) * ( fresnel * diffuse ) * specAngle;", "#else", "specular = specularColor * max( pow( dotNormalHalf, shininess ), 0.0 ) * diffuse * specAngle;", "#endif", "#ifdef AREA_TEXTURE", "const float hard = 16.0;", "const float gloss = 16.0;", "vec3 specPlane = lightPositionVS + ( lightRightVS * dirSpec2D.x + lightUpVS * dirSpec2D.y );", "float dist = max( distance( vertexPositionVS.xyz, specPlane ), 0.0 );", "float d = ( ( 1.0 / hard ) / 2.0 ) * ( dist / gloss );", "w = max( w, 0.0 );", "h = max( h, 0.0 );", "vec2 co = dirSpec2D / ( d + 1.0 );", "co /= 2.0 * vec2( w, h );", "co = co + vec2( 0.5 );", "co.y = 1.0 - co.y;", "float lod = ( 2.0 / hard * max( dist, 0.0 ) );", "vec4 t00 = texture2D( samplerTexture, co, lod );", "vec4 t01 = texture2D( samplerTexture, co, lod + 1.0 );", "vec4 spec = mix( t00, t01, 0.5 );", "specular *= spec.xyz;", "#endif", "}", "diffuse -= diffuse * fresnel * specAngle;", "float occlusion = 1.0;", "#ifdef USE_SHADOWMAP", "vec4 posLightCS = matShadow * vertexPositionVS;", "vec2 shadowCoord = ( posLightCS.xy / posLightCS.w ) * 0.5 + 0.5;", "float vertexDepth = posLightCS.z / posLightCS.w;", "#if defined( DEPTH_TEXTURES )", "vertexDepth = vertexDepth * 0.5 + 0.5;", "#endif", "#if !defined( SLOPE_DEPTH_BIAS )", "vertexDepth -= shadowBias;", "#endif", "#if defined( SHADOWMAP_TYPE_PCF )", "float shadowValue = sampleShadowPCF( samplerShadowMap, shadowMapSize, shadowCoord, vertexDepth );", "#elif defined( SHADOWMAP_TYPE_PCF_SOFT )", "float shadowValue = sampleShadowPCFSoft( samplerShadowMap, shadowMapSize, shadowCoord, vertexDepth );", "#else", "float shadowDepth = texture2D( samplerShadowMap, shadowCoord ).x;", "float shadowValue = float( vertexDepth > shadowDepth );", "#endif", "occlusion = 1.0 - shadowDarkness * shadowValue;", "#endif", "float dist = distance( vertexPositionVS.xyz, nearestPointInside );", "float attenuation = calculateAttenuation( dist ) * occlusion;", XG.DeferredShaderChunk.combine, "}"].join("\n"),
        vertexShader: XG.ShaderChunk.vertexShaderFullscreenTriangle
    },
    XG.DeferredShaders.imageLight = {
        uniforms: XG.UniformsUtils.merge([XG.DeferredUniformsLib.gbuffers, {
            matProjInverse: {
                type: "m4",
                value: new XG.Matrix4,
                shared: !0
            },
            matViewInverse: {
                type: "m4",
                value: new XG.Matrix4,
                shared: !0
            },
            samplerSpecular: {
                type: "t",
                value: null
            },
            samplerDiffuse: {
                type: "t",
                value: null
            },
            samplerMip: {
                type: "t",
                value: null
            },
            samplerSSAO: {
                type: "t",
                value: null
            },
            maxMipSpecular: {
                type: "f",
                value: 7
            },
            lightIntensity: {
                type: "f",
                value: 1
            },
            lightPositionWS: {
                type: "v3",
                value: new XG.Vector3(0, 0, 0)
            },
            lightSize: {
                type: "v3",
                value: new XG.Vector3(1, 1, 1)
            }
        }]),
        fragmentShader: ["uniform mat4 matProjInverse;", "uniform mat4 matViewInverse;", "uniform samplerCube samplerSpecular;", "uniform samplerCube samplerDiffuse;", "#ifdef USE_SSAO", "uniform sampler2D samplerSSAO;", "#endif", "uniform float maxMipSpecular;", "uniform float lightIntensity;", "#ifdef LIGHT_LOCAL", "uniform vec3 lightPositionWS;", "uniform vec3 lightSize;", "#endif", "#if !defined( SUPPORTS_TEXTURE_LOD )", "uniform samplerCube samplerMip;", "#endif", XG.DeferredShaderChunk.gbuffersUniforms, XG.DeferredShaderChunk.unpackFloat, XG.DeferredShaderChunk.environmentBRDF, "float maxLength( vec3 v ) {", "return max( v.x, max( v.y, v.z ) );", "}", "void main() {", XG.DeferredShaderChunk.computeVertexPositionVS, "#ifdef LIGHT_LOCAL", "vec4 vertexPositionWS = matViewInverse * vertexPositionVS;", "vec3 lightVectorWS = abs( lightPositionWS.xyz - vertexPositionWS.xyz );", "if ( lightVectorWS.x > lightSize.x || lightVectorWS.y > lightSize.y || lightVectorWS.z > lightSize.z ) discard;", "float localFade = max( 1.0 - maxLength( lightVectorWS / lightSize ), 0.0 );", "#else", "float localFade = 1.0;", "#endif", XG.DeferredShaderChunk.computeNormal, XG.DeferredShaderChunk.unpackColorMap, "vec3 eyeVector = normalize( -vertexPositionVS.xyz );", "vec3 reflectVS = reflect( -eyeVector, normal );", "vec4 reflectWS = matViewInverse * vec4( reflectVS, 0.0 );", "#ifdef LIGHT_LOCAL", "vec3 BoxMin = lightPositionWS - lightSize;", "vec3 BoxMax = lightPositionWS + lightSize;", "vec3 FirstPlaneIntersect  = ( BoxMax - vertexPositionWS.xyz ) / reflectWS.xyz;", "vec3 SecondPlaneIntersect = ( BoxMin - vertexPositionWS.xyz ) / reflectWS.xyz;", "vec3 FurthestPlane = max( FirstPlaneIntersect, SecondPlaneIntersect );", "float Distance = min( min( FurthestPlane.x, FurthestPlane.y ), FurthestPlane.z );", "vec3 IntersectPositionWS = vertexPositionWS.xyz + reflectWS.xyz * Distance;", "reflectWS.xyz = IntersectPositionWS - lightPositionWS;", "#endif", "vec3 cubeCoord = reflectWS.xyz;", "float gloss = shininess / 8192.0;", "float maxMipLevel = maxMipSpecular - 2.0;", "#ifdef SUPPORTS_TEXTURE_LOD", "float mipLod = max( ( maxMipLevel * ( 1.0 - gloss ) ), 1.5 );", "vec3 cubeColorSpecular = textureCubeLodEXT( samplerSpecular, cubeCoord, mipLod ).rgb;", "#ifndef CUBE_SPECULAR_LINEAR", "cubeColorSpecular *= cubeColorSpecular;", "#endif", "#else", "const float mipUnit = 255.0 / 16.0;", "#ifdef SPECULAR_MIP_FIX", "float curvature = length( fwidth( cubeCoord ) );", "float mipLevelMinification = mipUnit * textureCube( samplerMip, cubeCoord, -curvature ).a;", "float mipLevelMagnification = mipUnit * textureCube( samplerMip, cubeCoord, maxMipSpecular - 1.0 - curvature ).a;", "#else", "const float curvature = 0.0;", "float mipLevelMinification = mipUnit * textureCube( samplerMip, cubeCoord ).a;", "float mipLevelMagnification = mipUnit * textureCube( samplerMip, cubeCoord, maxMipSpecular - 1.0 ).a;", "#endif", "float mipLevel;", "if ( mipLevelMinification == 0.0 ) {", "mipLevel = mipLevelMagnification - ( maxMipSpecular - 1.0 );", "} else {", "mipLevel = mipLevelMinification;", "}", "float mipBias = max( ( maxMipLevel * ( 1.0 - gloss ) ) - mipLevel, 0.0 );", "mipBias -= curvature;", "vec3 cubeColorSpecular = textureCube( samplerSpecular, cubeCoord, mipBias ).rgb;", "#ifndef CUBE_SPECULAR_LINEAR", "cubeColorSpecular *= cubeColorSpecular;", "#endif", "#endif", "vec4 normalWS = matViewInverse * vec4( normal, 0.0 );", "vec3 cubeColorDiffuse = textureCube( samplerDiffuse, normalWS.xyz ).rgb;", "#ifndef CUBE_DIFFUSE_LINEAR", "cubeColorDiffuse *= cubeColorDiffuse;", "#endif", "vec3 fresnelEnv = EnvironmentBRDF( gloss, dot( eyeVector, normal ), specularColor );", "vec3 diffuse = ( 1.0 - fresnelEnv ) * cubeColorDiffuse;", "vec3 specular = fresnelEnv * cubeColorSpecular;", "#ifdef USE_SSAO", "float occlusion = texture2D( samplerSSAO, texCoord ).x;", "#else", "float occlusion = 1.0;", "#endif", "gl_FragColor = vec4( lightIntensity * ( albedo * diffuse + specular ), occlusion * occlusion * lightMapIntensity * localFade );", "}"].join("\n"),
        vertexShader: ["void main() { ", "#ifdef LIGHT_LOCAL", "vec4 mvPosition = modelViewMatrix * vec4( position, 1.0 );", "gl_Position = projectionMatrix * mvPosition;", "#else", "gl_Position = vec4( position.xyz, 1.0 );", "#endif", "}"].join("\n")
    },
    XG.DeferredShaders.composite = {
        uniforms: XG.UniformsUtils.merge([XG.UniformsLib.fogAtmo, {
            samplerLight: {
                type: "t",
                value: null
            },
            samplerBloom: {
                type: "t",
                value: null
            },
            samplerDepth: {
                type: "t",
                value: null
            },
            samplerParticles: {
                type: "t",
                value: null
            },
            samplerParticlesRevealage: {
                type: "t",
                value: null
            },
            samplerBlur: {
                type: "t",
                value: null
            },
            samplerBlurAmount: {
                type: "t",
                value: null
            },
            brightness: {
                type: "f",
                value: 1
            },
            whitePoint: {
                type: "f",
                value: 1
            },
            bloomStrength: {
                type: "f",
                value: 1
            },
            cameraNearFar: {
                type: "v2",
                value: new XG.Vector2(1, 1e3)
            }
        }]),
        fragmentShader: ["varying vec2 vUv;", "uniform sampler2D samplerLight;", "#ifdef BLOOM_ENABLED", "uniform sampler2D samplerBloom;", "uniform float bloomStrength;", "#endif", "#ifdef OFFSCREEN_PARTICLES", "uniform sampler2D samplerParticles;", "#ifdef PARTICLE_OIT", "uniform sampler2D samplerParticlesRevealage;", "#endif", "#endif", "#ifdef FANCY_DOF", "uniform sampler2D samplerBlur;", "uniform sampler2D samplerBlurAmount;", "#endif", "#ifdef FOG_ENABLED", "uniform sampler2D samplerDepth;", "uniform vec2 cameraNearFar;", "#endif", XG.ShaderChunk.fogAtmoFragmentPars, XG.ShaderChunk.linearDepthFragmentPars, XG.ShaderChunk.tonemappingFragmentPars, XG.ShaderChunk.ditheringFragmentPars, XG.DeferredShaderChunk.unpackFloat, "void main() {", "vec3 color = texture2D( samplerLight, vUv ).xyz;", "#ifdef FOG_ENABLED", "#if defined( RGBA_DEPTH )", "vec4 packedDepth = texture2D( samplerDepth, vUv );", "float depth = unpackDepth( packedDepth );", "#elif defined( FLOAT_DEPTH )", "float depth = texture2D( samplerDepth, vUv ).w;", "#elif defined( TEXTURE_DEPTH )", "float depth = texture2D( samplerDepth, vUv ).x * 2.0 - 1.0;", "#endif", "float linearDepth = linearizeDepth( depth, cameraNearFar );", "color = addFog( color, linearDepth );", "#endif", "#ifdef FANCY_DOF", "float bias = texture2D( samplerBlurAmount, vUv ).a;", "vec3 blur = texture2D( samplerBlur, vUv ).rgb;", "color = mix( color, blur, smoothstep( 0.0, 0.1, bias ) );", "#endif", "#ifdef OFFSCREEN_PARTICLES", "#if defined( PARTICLE_OIT )", "vec4 accum = texture2D( samplerParticles, vUv );", "float rev = texture2D( samplerParticlesRevealage, vUv ).r;", "vec4 transparent = vec4( accum.rgb / clamp( rev, 1e-4, 5e4 ), accum.a );", "color = transparent.a * color.rgb + ( 1.0 - transparent.a ) * transparent.rgb;", "#else", "vec3 particleColor = texture2D( samplerParticles, vUv ).xyz;", "color += particleColor;", "#endif", "#endif", "#ifdef TONEMAPPING", "color = applyTonemapping( color, brightness, whitePoint );", "#endif", "#ifdef DITHERING_ENABLED", "color = applyDithering( color, vUv );", "#endif", "#ifdef BLOOM_ENABLED", "vec3 bloomColor = texture2D( samplerBloom, vUv ).xyz;", "color += bloomStrength * bloomColor;", "#endif", "gl_FragColor = vec4( color, 1.0 );", "}"].join("\n"),
        vertexShader: XG.ShaderChunk.vertexShaderFullscreenTriangleUV
    },
    XG.ConvolutionShader = {
        defines: {
            KERNEL_SIZE_FLOAT: "25.0",
            KERNEL_SIZE_INT: "25"
        },
        uniforms: {
            tDiffuse: {
                type: "t",
                value: null
            },
            uImageIncrement: {
                type: "v2",
                value: new XG.Vector2(.001953125, 0)
            },
            cKernel: {
                type: "fv1",
                value: []
            }
        },
        vertexShader: ["uniform vec2 uImageIncrement;", "varying vec2 vUv;", "void main() {", "vUv = uv - ( ( KERNEL_SIZE_FLOAT - 1.0 ) / 2.0 ) * uImageIncrement;", "gl_Position = vec4( position.xyz, 1.0 );", "}"].join("\n"),
        fragmentShader: ["uniform float cKernel[ KERNEL_SIZE_INT ];", "uniform sampler2D tDiffuse;", "uniform vec2 uImageIncrement;", "varying vec2 vUv;", "void main() {", "vec2 imageCoord = vUv;", "vec4 sum = vec4( 0.0, 0.0, 0.0, 0.0 );", "for( int i = 0; i < KERNEL_SIZE_INT; i ++ ) {", "sum += texture2D( tDiffuse, imageCoord ) * cKernel[ i ];", "imageCoord += uImageIncrement;", "}", "gl_FragColor = sum;", "}"].join("\n"),
        buildKernel: function (e) {
            function t(e, t) {
                return Math.exp(-(e * e) / (2 * t * t))
            }
            var r, a, i, o, n = 25, s = 2 * Math.ceil(3 * e) + 1;
            for (s > n && (s = n),
                o = .5 * (s - 1),
                a = new Array(s),
                i = 0,
                r = 0; s > r; ++r)
                a[r] = t(r - o, e),
                    i += a[r];
            for (r = 0; s > r; ++r)
                a[r] /= i;
            return a
        }
    },
    XG.CopyShader = {
        uniforms: {
            tDiffuse: {
                type: "t",
                value: null
            },
            opacity: {
                type: "f",
                value: 1
            }
        },
        vertexShader: XG.ShaderChunk.vertexShaderFullscreenTriangleUV,
        fragmentShader: ["uniform float opacity;", "uniform sampler2D tDiffuse;", "varying vec2 vUv;", "void main() {", "vec4 texel = texture2D( tDiffuse, vUv );", "gl_FragColor = opacity * texel;", "}"].join("\n")
    },
    XG.FXAAShader = {
        uniforms: {
            tDiffuse: {
                type: "t",
                value: null
            },
            resolution: {
                type: "v2",
                value: new XG.Vector2(1 / 1024, 1 / 512)
            }
        },
        vertexShader: XG.ShaderChunk.vertexShaderFullscreenTriangleUV,
        fragmentShader: ["uniform sampler2D tDiffuse;", "uniform vec2 resolution;", "varying vec2 vUv;", "#define FXAA_REDUCE_MIN   (1.0/128.0)", "#define FXAA_REDUCE_MUL   (1.0/8.0)", "#define FXAA_SPAN_MAX     8.0", "void main() {", "vec3 rgbNW = texture2D( tDiffuse, ( gl_FragCoord.xy + vec2( -1.0, -1.0 ) ) * resolution ).xyz;", "vec3 rgbNE = texture2D( tDiffuse, ( gl_FragCoord.xy + vec2( 1.0, -1.0 ) ) * resolution ).xyz;", "vec3 rgbSW = texture2D( tDiffuse, ( gl_FragCoord.xy + vec2( -1.0, 1.0 ) ) * resolution ).xyz;", "vec3 rgbSE = texture2D( tDiffuse, ( gl_FragCoord.xy + vec2( 1.0, 1.0 ) ) * resolution ).xyz;", "vec4 rgbaM  = texture2D( tDiffuse,  gl_FragCoord.xy  * resolution );", "vec3 rgbM  = rgbaM.xyz;", "float opacity  = rgbaM.w;", "vec3 luma = vec3( 0.299, 0.587, 0.114 );", "float lumaNW = dot( rgbNW, luma );", "float lumaNE = dot( rgbNE, luma );", "float lumaSW = dot( rgbSW, luma );", "float lumaSE = dot( rgbSE, luma );", "float lumaM  = dot( rgbM,  luma );", "float lumaMin = min( lumaM, min( min( lumaNW, lumaNE ), min( lumaSW, lumaSE ) ) );", "float lumaMax = max( lumaM, max( max( lumaNW, lumaNE) , max( lumaSW, lumaSE ) ) );", "vec2 dir;", "dir.x = -((lumaNW + lumaNE) - (lumaSW + lumaSE));", "dir.y =  ((lumaNW + lumaSW) - (lumaNE + lumaSE));", "float dirReduce = max( ( lumaNW + lumaNE + lumaSW + lumaSE ) * ( 0.25 * FXAA_REDUCE_MUL ), FXAA_REDUCE_MIN );", "float rcpDirMin = 1.0 / ( min( abs( dir.x ), abs( dir.y ) ) + dirReduce );", "dir = min( vec2( FXAA_SPAN_MAX,  FXAA_SPAN_MAX),", "max( vec2(-FXAA_SPAN_MAX, -FXAA_SPAN_MAX),", "dir * rcpDirMin)) * resolution;", "vec3 rgbA = 0.5 * (", "texture2D( tDiffuse, gl_FragCoord.xy  * resolution + dir * ( 1.0 / 3.0 - 0.5 ) ).xyz +", "texture2D( tDiffuse, gl_FragCoord.xy  * resolution + dir * ( 2.0 / 3.0 - 0.5 ) ).xyz );", "vec3 rgbB = rgbA * 0.5 + 0.25 * (", "texture2D( tDiffuse, gl_FragCoord.xy  * resolution + dir * -0.5 ).xyz +", "texture2D( tDiffuse, gl_FragCoord.xy  * resolution + dir * 0.5 ).xyz );", "float lumaB = dot( rgbB, luma );", "if ( ( lumaB < lumaMin ) || ( lumaB > lumaMax ) ) {", "gl_FragColor = vec4( rgbA, opacity );", "} else {", "gl_FragColor = vec4( rgbB, opacity );", "}", "}"].join("\n")
    },
    XG.SSAOShader = {
        uniforms: {
            tDepth: {
                type: "t",
                value: null
            },
            size: {
                type: "v2",
                value: new XG.Vector2(512, 512)
            },
            cameraCoef: {
                type: "v3",
                value: new XG.Vector3(101, 99, 2)
            },
            onlyAO: {
                type: "i",
                value: 0
            },
            aoClamp: {
                type: "f",
                value: .3
            },
            samplePoints: {
                type: "fv2",
                value: XG.Math.generatePoissonDiscSamples(9)
            }
        },
        vertexShader: XG.ShaderChunk.vertexShaderFullscreenTriangleUV,
        fragmentShader: ["#define PREBAKED_SAMPLES", "#define NUM_PREBAKED_SAMPLES 9", "uniform vec3 cameraCoef;", "uniform vec2 size;", "uniform float aoClamp;", "uniform sampler2D tDepth;", "uniform vec2 samplePoints[ NUM_PREBAKED_SAMPLES ];", "varying vec2 vUv;", "#define DL 2.399963229728653", "#define EULER 2.718281828459045", "#define WIDTH size.x", "#define HEIGHT size.y", "#define CAMERA_FAR_PLUS_NEAR cameraCoef.x", "#define CAMERA_FAR_MINUS_NEAR cameraCoef.y", "#define CAMERA_NEAR2 cameraCoef.z", "#ifndef SAMPLES", "#define SAMPLES 8", "#endif", "#ifndef RADIUS", "#define RADIUS 15.0", "#endif", "const int samples = SAMPLES;", "const float radius = RADIUS;", "#define USE_NOISE 1", "const float noiseAmount = 0.0002;", "const float diffAreaSq = 0.16;", "const float gDisplace = 0.4;", "#ifdef RGBA_DEPTH", "float unpackDepth( vec4 rgba ) {", "return clamp( dot( rgba, vec4( 1.0, 1.0/255.0, 1.0/65025.0, 1.0/16581375.0 ) ), 0.0, 1.0 );", "}", "#endif", "vec2 rand( const in vec2 coord ) {", "#ifdef USE_NOISE", "float nx = dot ( coord, vec2( 12.9898, 78.233 ) );", "float ny = dot ( coord, vec2( 25.9796, 156.466 ) );", "vec2 noise = clamp( fract ( 43758.5453 * sin( vec2( nx, ny ) ) ), 0.0, 1.0 );", "#else", "float ff = fract( 1.0 - coord.s * ( WIDTH / 2.0 ) );", "float gg = fract( coord.t * ( HEIGHT / 2.0 ) );", "vec2 noise = vec2( 0.25, 0.75 ) * vec2( ff ) + vec2( 0.75, 0.25 ) * gg;", "#endif", "return ( noise * 2.0  - 1.0 ) * noiseAmount;", "}", "float readDepth( const in vec2 coord ) {", "#if defined( RGBA_DEPTH )", "vec4 packedDepth = texture2D( tDepth, coord );", "float depth = unpackDepth( packedDepth );", "#elif defined( FLOAT_DEPTH )", "float depth = texture2D( tDepth, coord ).w;", "#elif defined( TEXTURE_DEPTH )", "float depth = texture2D( tDepth, coord ).x * 2.0 - 1.0;", "#endif", "return CAMERA_NEAR2 / ( CAMERA_FAR_PLUS_NEAR - depth * CAMERA_FAR_MINUS_NEAR );", "}", "float compareDepths( const in float depth1, const in float depth2, inout int far ) {", "float gareaSq = 4.0;", "float diff = ( depth1 - depth2 ) * 100.0;", "if ( diff < gDisplace ) {", "gareaSq = diffAreaSq;", "} else {", "far = 1;", "}", "float dd = diff - gDisplace;", "return pow( EULER, -2.0 * dd * dd / gareaSq );", "}", "float calcAO( const in float depth, const in float dw, const in float dh ) {", "float dd = radius - depth * radius;", "vec2 vv = vec2( dw, dh );", "vec2 coord1 = vUv + dd * vv;", "vec2 coord2 = vUv - dd * vv;", "float temp1 = 0.0;", "float temp2 = 0.0;", "int far = 0;", "temp1 = compareDepths( depth, readDepth( coord1 ), far );", "if ( far > 0 ) {", "temp2 = compareDepths( readDepth( coord2 ), depth, far );", "temp1 += ( 1.0 - temp1 ) * temp2;", "}", "return temp1;", "}", "void main() {", "vec2 noise = rand( vUv );", "float depth = readDepth( vUv );", "float tt = clamp( depth, aoClamp, 1.0 );", "float w = ( 1.0 / WIDTH )  / tt + ( noise.x * ( 1.0 - noise.x ) );", "float h = ( 1.0 / HEIGHT ) / tt + ( noise.y * ( 1.0 - noise.y ) );", "float pw = 0.0;", "float ph = 0.0;", "float ao = 0.0;", "#if defined( PREBAKED_SAMPLES )", "for ( int i = 0; i < NUM_PREBAKED_SAMPLES; i ++ ) {", "vec2 sample = samplePoints[ i ];", "ao += calcAO( depth, sample.x * w, sample.y * h );", "}", "ao /= float( NUM_PREBAKED_SAMPLES );", "#else", "float dz = 1.0 / float( samples );", "float z = 1.0 - dz / 2.0;", "float l = 0.0;", "for ( int i = 0; i <= samples; i ++ ) {", "float r = sqrt( 1.0 - z );", "pw = cos( l ) * r;", "ph = sin( l ) * r;", "ao += calcAO( depth, pw * w, ph * h );", "z = z - dz;", "l = l + DL;", "}", "ao /= float( samples );", "#endif", "gl_FragColor = vec4( vec3( 1.0 - ao ), 1.0 );", "}"].join("\n")
    },
    XG.SSAOHorizontalBlurShader = {
        uniforms: {
            tDiffuse: {
                type: "t",
                value: null
            },
            h: {
                type: "f",
                value: 1 / 512
            }
        },
        vertexShader: XG.ShaderChunk.vertexShaderFullscreenTriangleUV,
        fragmentShader: ["uniform sampler2D tDiffuse;", "uniform float h;", "varying vec2 vUv;", "void main() {", "vec4 sum = vec4( 0.0 );", "vec4 h1 = texture2D( tDiffuse, vec2( vUv.x - 1.0 * h, vUv.y ) );", "vec4 h2 = texture2D( tDiffuse, vec2( vUv.x + 1.0 * h, vUv.y ) );", "vec4 h0 = texture2D( tDiffuse, vec2( vUv.x, vUv.y ) );", "vec4 m = ( h1 - h2 ) * 0.5;", "float d = abs( h0.x - m.x );", "if ( d > 0.15 ) {", "sum = min( h1, h2 );", "} else {", "sum += texture2D( tDiffuse, vec2( vUv.x - 4.0 * h, vUv.y ) ) * 0.051;", "sum += texture2D( tDiffuse, vec2( vUv.x - 3.0 * h, vUv.y ) ) * 0.0918;", "sum += texture2D( tDiffuse, vec2( vUv.x - 2.0 * h, vUv.y ) ) * 0.12245;", "sum += h1 * 0.1531;", "sum += h0 * 0.1633;", "sum += h2 * 0.1531;", "sum += texture2D( tDiffuse, vec2( vUv.x + 2.0 * h, vUv.y ) ) * 0.12245;", "sum += texture2D( tDiffuse, vec2( vUv.x + 3.0 * h, vUv.y ) ) * 0.0918;", "sum += texture2D( tDiffuse, vec2( vUv.x + 4.0 * h, vUv.y ) ) * 0.051;", "}", "gl_FragColor = sum;", "}"].join("\n")
    },
    XG.SSAOVerticalBlurShader = {
        uniforms: {
            tDiffuse: {
                type: "t",
                value: null
            },
            v: {
                type: "f",
                value: 1 / 512
            }
        },
        vertexShader: XG.ShaderChunk.vertexShaderFullscreenTriangleUV,
        fragmentShader: ["uniform sampler2D tDiffuse;", "uniform float v;", "varying vec2 vUv;", "void main() {", "vec4 sum = vec4( 0.0 );", "vec4 v1 = texture2D( tDiffuse, vec2( vUv.x, vUv.y - 1.0 * v ) );", "vec4 v2 = texture2D( tDiffuse, vec2( vUv.x, vUv.y + 1.0 * v ) );", "vec4 v0 = texture2D( tDiffuse, vec2( vUv.x, vUv.y ) );", "vec4 m = ( v1 - v2 ) * 0.5;", "float d = abs( v0.x - m.x );", "if ( d > 0.15 ) {", "sum = min( v1, v2 );", "} else {", "sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 4.0 * v ) ) * 0.051;", "sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 3.0 * v ) ) * 0.0918;", "sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 2.0 * v ) ) * 0.12245;", "sum += v1 * 0.1531;", "sum += v0 * 0.1633;", "sum += v2 * 0.1531;", "sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 2.0 * v ) ) * 0.12245;", "sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 3.0 * v ) ) * 0.0918;", "sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 4.0 * v ) ) * 0.051;", "}", "gl_FragColor = sum;", "}"].join("\n")
    },
    XG.SSAOBilateralHorizontalBlurShader = {
        uniforms: {
            tDiffuse: {
                type: "t",
                value: null
            },
            tDepth: {
                type: "t",
                value: null
            },
            tNormal: {
                type: "t",
                value: null
            },
            h: {
                type: "f",
                value: 1 / 512
            },
            cameraCoef: {
                type: "v3",
                value: new XG.Vector3(101, 99, 2)
            }
        },
        vertexShader: XG.ShaderChunk.vertexShaderFullscreenTriangleUV,
        fragmentShader: ["uniform vec3 cameraCoef;", "#define CAMERA_FAR_PLUS_NEAR cameraCoef.x", "#define CAMERA_FAR_MINUS_NEAR cameraCoef.y", "#define CAMERA_NEAR2 cameraCoef.z", "float linearizeDepth( float d ) {", "return CAMERA_NEAR2 / ( CAMERA_FAR_PLUS_NEAR - d * CAMERA_FAR_MINUS_NEAR );", "}", "float computeWeight( vec4 a, vec4 b ) {", "vec3 na = a.xyz * 2.0 - 1.0;", "vec3 nb = b.xyz * 2.0 - 1.0;", "float dotab = max( dot( na, nb ), 0.0 );", "float wn = pow( dotab, 32.0 );", "float za = linearizeDepth( a.w );", "float zb = linearizeDepth( b.w );", "float zz = 10.0 * abs( za - zb );", "float wz = 1.0 / ( 1.0 + zz );", "return wn * wz;", "}", "uniform sampler2D tDiffuse;", "uniform sampler2D tDepth;", "uniform float h;", "#if defined( RGBA_DEPTH )", "float unpackDepth( vec4 rgba ) {", "return clamp( dot( rgba, vec4( 1.0, 1.0/255.0, 1.0/65025.0, 1.0/16581375.0 ) ), 0.0, 1.0 );", "}", "uniform sampler2D tNormal;", "#elif defined( TEXTURE_DEPTH )", "uniform sampler2D tNormal;", "#endif", "varying vec2 vUv;", "void main() {", "vec4 sum = vec4( 0.0 );", "vec2 c1 = vec2( vUv.x - 1.0 * h, vUv.y );", "vec2 c2 = vec2( vUv.x + 1.0 * h, vUv.y );", "vec2 c3 = vec2( vUv.x - 2.0 * h, vUv.y );", "vec2 c4 = vec2( vUv.x + 2.0 * h, vUv.y );", "#if defined( RGBA_DEPTH )", "vec4 normalDepth0 = texture2D( tNormal, vUv );", "vec4 normalDepth1 = texture2D( tNormal, c1 );", "vec4 normalDepth2 = texture2D( tNormal, c2 );", "vec4 normalDepth3 = texture2D( tNormal, c3 );", "vec4 normalDepth4 = texture2D( tNormal, c4 );", "normalDepth0.w = unpackDepth( texture2D( tDepth, vUv ) );", "normalDepth1.w = unpackDepth( texture2D( tDepth, c1 ) );", "normalDepth2.w = unpackDepth( texture2D( tDepth, c2 ) );", "normalDepth3.w = unpackDepth( texture2D( tDepth, c3 ) );", "normalDepth4.w = unpackDepth( texture2D( tDepth, c4 ) );", "#elif defined( FLOAT_DEPTH )", "vec4 normalDepth0 = texture2D( tDepth, vUv );", "vec4 normalDepth1 = texture2D( tDepth, c1 );", "vec4 normalDepth2 = texture2D( tDepth, c2 );", "vec4 normalDepth3 = texture2D( tDepth, c3 );", "vec4 normalDepth4 = texture2D( tDepth, c4 );", "#elif defined( TEXTURE_DEPTH )", "vec4 normalDepth0 = texture2D( tNormal, vUv );", "vec4 normalDepth1 = texture2D( tNormal, c1 );", "vec4 normalDepth2 = texture2D( tNormal, c2 );", "vec4 normalDepth3 = texture2D( tNormal, c3 );", "vec4 normalDepth4 = texture2D( tNormal, c4 );", "normalDepth0.w = texture2D( tDepth, vUv ).x * 2.0 - 1.0;", "normalDepth1.w = texture2D( tDepth, c1 ).x * 2.0 - 1.0;", "normalDepth2.w = texture2D( tDepth, c2 ).x * 2.0 - 1.0;", "normalDepth3.w = texture2D( tDepth, c3 ).x * 2.0 - 1.0;", "normalDepth4.w = texture2D( tDepth, c4 ).x * 2.0 - 1.0;", "#endif", "float w0 = 0.1633;", "float w1 = computeWeight( normalDepth0, normalDepth1 ) * 0.1531;", "float w2 = computeWeight( normalDepth0, normalDepth2 ) * 0.1531;", "float w3 = computeWeight( normalDepth0, normalDepth3 ) * 0.12245;", "float w4 = computeWeight( normalDepth0, normalDepth4 ) * 0.12245;", "float ws = w0 + w1 + w2 + w3 + w4;", "vec4 h0 = texture2D( tDiffuse, vUv );", "vec4 h1 = texture2D( tDiffuse, c1 );", "vec4 h2 = texture2D( tDiffuse, c2 );", "vec4 h3 = texture2D( tDiffuse, c3 );", "vec4 h4 = texture2D( tDiffuse, c4 );", "sum += h3 * w3;", "sum += h1 * w1;", "sum += h0 * w0;", "sum += h2 * w2;", "sum += h4 * w4;", "sum /= ws;", "gl_FragColor = sum;", "}"].join("\n")
    },
    XG.SSAOBilateralVerticalBlurShader = {
        uniforms: {
            tDiffuse: {
                type: "t",
                value: null
            },
            tDepth: {
                type: "t",
                value: null
            },
            tNormal: {
                type: "t",
                value: null
            },
            v: {
                type: "f",
                value: 1 / 512
            },
            cameraCoef: {
                type: "v3",
                value: new XG.Vector3(101, 99, 2)
            }
        },
        vertexShader: XG.ShaderChunk.vertexShaderFullscreenTriangleUV,
        fragmentShader: ["uniform vec3 cameraCoef;", "#define CAMERA_FAR_PLUS_NEAR cameraCoef.x", "#define CAMERA_FAR_MINUS_NEAR cameraCoef.y", "#define CAMERA_NEAR2 cameraCoef.z", "float linearizeDepth( float d ) {", "return CAMERA_NEAR2 / ( CAMERA_FAR_PLUS_NEAR - d * CAMERA_FAR_MINUS_NEAR );", "}", "float computeWeight( vec4 a, vec4 b ) {", "vec3 na = a.xyz * 2.0 - 1.0;", "vec3 nb = b.xyz * 2.0 - 1.0;", "float dotab = max( dot( na, nb ), 0.0 );", "float wn = pow( dotab, 32.0 );", "float za = linearizeDepth( a.w );", "float zb = linearizeDepth( b.w );", "float zz = 10.0 * abs( za - zb );", "float wz = 1.0 / ( 1.0 + zz );", "return wn * wz;", "}", "uniform sampler2D tDiffuse;", "uniform sampler2D tDepth;", "uniform float v;", "#if defined( RGBA_DEPTH )", "float unpackDepth( vec4 rgba ) {", "return clamp( dot( rgba, vec4( 1.0, 1.0/255.0, 1.0/65025.0, 1.0/16581375.0 ) ), 0.0, 1.0 );", "}", "uniform sampler2D tNormal;", "#elif defined( TEXTURE_DEPTH )", "uniform sampler2D tNormal;", "#endif", "varying vec2 vUv;", "void main() {", "vec4 sum = vec4( 0.0 );", "vec2 c1 = vec2( vUv.x, vUv.y - 1.0 * v );", "vec2 c2 = vec2( vUv.x, vUv.y + 1.0 * v );", "#if defined( RGBA_DEPTH )", "vec4 normalDepth0 = texture2D( tNormal, vUv );", "vec4 normalDepth1 = texture2D( tNormal, c1 );", "vec4 normalDepth2 = texture2D( tNormal, c2 );", "normalDepth0.w = unpackDepth( texture2D( tDepth, vUv ) );", "normalDepth1.w = unpackDepth( texture2D( tDepth, c1 ) );", "normalDepth2.w = unpackDepth( texture2D( tDepth, c2 ) );", "#elif defined( FLOAT_DEPTH )", "vec4 normalDepth0 = texture2D( tDepth, vUv );", "vec4 normalDepth1 = texture2D( tDepth, c1 );", "vec4 normalDepth2 = texture2D( tDepth, c2 );", "#elif defined( TEXTURE_DEPTH )", "vec4 normalDepth0 = texture2D( tNormal, vUv );", "vec4 normalDepth1 = texture2D( tNormal, c1 );", "vec4 normalDepth2 = texture2D( tNormal, c2 );", "normalDepth0.w = texture2D( tDepth, vUv ).x * 2.0 - 1.0;", "normalDepth1.w = texture2D( tDepth, c1 ).x * 2.0 - 1.0;", "normalDepth2.w = texture2D( tDepth, c2 ).x * 2.0 - 1.0;", "#endif", "float w0 = 0.1633;", "float w1 = computeWeight( normalDepth0, normalDepth1 ) * 0.1531;", "float w2 = computeWeight( normalDepth0, normalDepth2 ) * 0.1531;", "float ws = w0 + w1 + w2;", "vec4 h0 = texture2D( tDiffuse, vUv );", "vec4 h1 = texture2D( tDiffuse, c1 );", "vec4 h2 = texture2D( tDiffuse, c2 );", "sum += h1 * w1;", "sum += h0 * w0;", "sum += h2 * w2;", "sum /= ws;", "gl_FragColor = sum;", "}"].join("\n")
    },
    XG.BloomHorizontalBlurShader = {
        uniforms: {
            tDiffuse: {
                type: "t",
                value: null
            },
            h: {
                type: "f",
                value: 1 / 512
            }
        },
        vertexShader: XG.ShaderChunk.vertexShaderFullscreenTriangleUV,
        fragmentShader: ["uniform sampler2D tDiffuse;", "uniform float h;", "varying vec2 vUv;", "void main() {", "vec3 sum = vec3( 0.0 );", "sum += texture2D( tDiffuse, vec2( vUv.x - 4.0 * h, vUv.y ) ).xyz * 0.051;", "sum += texture2D( tDiffuse, vec2( vUv.x - 3.0 * h, vUv.y ) ).xyz * 0.0918;", "sum += texture2D( tDiffuse, vec2( vUv.x - 2.0 * h, vUv.y ) ).xyz * 0.12245;", "sum += texture2D( tDiffuse, vec2( vUv.x - 1.0 * h, vUv.y ) ).xyz * 0.1531;", "sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ).xyz * 0.1633;", "sum += texture2D( tDiffuse, vec2( vUv.x + 1.0 * h, vUv.y ) ).xyz * 0.1531;", "sum += texture2D( tDiffuse, vec2( vUv.x + 2.0 * h, vUv.y ) ).xyz * 0.12245;", "sum += texture2D( tDiffuse, vec2( vUv.x + 3.0 * h, vUv.y ) ).xyz * 0.0918;", "sum += texture2D( tDiffuse, vec2( vUv.x + 4.0 * h, vUv.y ) ).xyz * 0.051;", "gl_FragColor.xyz = sum;", "gl_FragColor.w = 1.0;", "}"].join("\n")
    },
    XG.BloomVerticalBlurShader = {
        uniforms: {
            tDiffuse: {
                type: "t",
                value: null
            },
            v: {
                type: "f",
                value: 1 / 512
            }
        },
        vertexShader: XG.ShaderChunk.vertexShaderFullscreenTriangleUV,
        fragmentShader: ["uniform sampler2D tDiffuse;", "uniform float v;", "varying vec2 vUv;", "void main() {", "vec3 sum = vec3( 0.0 );", "sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 4.0 * v ) ).xyz * 0.051;", "sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 3.0 * v ) ).xyz * 0.0918;", "sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 2.0 * v ) ).xyz * 0.12245;", "sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 1.0 * v ) ).xyz * 0.1531;", "sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ).xyz * 0.1633;", "sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 1.0 * v ) ).xyz * 0.1531;", "sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 2.0 * v ) ).xyz * 0.12245;", "sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 3.0 * v ) ).xyz * 0.0918;", "sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 4.0 * v ) ).xyz * 0.051;", "gl_FragColor.xyz = sum;", "gl_FragColor.w = 1.0;", "}"].join("\n")
    },
    XG.BloomFilterShader = {
        uniforms: {
            tSource: {
                type: "t",
                value: null
            },
            threshold: {
                type: "f",
                value: 1
            },
            brightness: {
                type: "f",
                value: 1
            },
            whitePoint: {
                type: "f",
                value: 1
            }
        },
        vertexShader: XG.ShaderChunk.vertexShaderFullscreenTriangleUV,
        fragmentShader: ["uniform sampler2D tSource;", "uniform float threshold;", XG.ShaderChunk.tonemappingFragmentPars, "varying vec2 vUv;", "void main() {", "vec3 color = texture2D( tSource, vUv ).rgb;", "const vec3 luma = vec3( 0.299, 0.587, 0.114 );", "float v = dot( color, luma );", "vec3 outColor = vec3( 0.0 );", "if ( v > threshold ) {", "outColor = applyTonemapping( color, brightness, whitePoint );", "}", "gl_FragColor = vec4( outColor, 1.0 );", "}"].join("\n")
    },
    XG.IBLDiffuseConvolutionShader = {
        uniforms: {
            tCube: {
                type: "t",
                value: null
            }
        },
        vertexShader: ["varying vec3 vWorldNormal;", "void main() {", "vec4 worldNormal = modelMatrix * vec4( normal, 0.0 );", "vWorldNormal = worldNormal.xyz;", "vec4 mvPosition = modelViewMatrix * vec4( position, 1.0 );", "gl_Position = projectionMatrix * mvPosition;", "}"].join("\n"),
        fragmentShader: ["uniform samplerCube tCube;", "varying vec3 vWorldNormal;", "const int zSamples = 30;", "const int tSamples = 2 * zSamples;", "const float zFract = 1.0 / float( zSamples );", "const float tFract = 3.14159265 * zFract;", "const float normFract = 4.0 * 3.14159265 / float( ( tSamples + 1 ) * ( tSamples ) );", "void main() {", "vec3 surfaceNormal = normalize( vWorldNormal );", "vec3 total = vec3( 0.0 );", "for ( int z = -zSamples; z <= zSamples; z ++ ) {", "for ( int t = 0; t < tSamples; t ++ ) {", "float fz = float( z ) * zFract;", "float ft = float( t ) * tFract;", "float r = sqrt( 1.0 - fz * fz );", "float x = r * cos( ft );", "float y = r * sin( ft );", "vec3 sampleNormal = vec3( x, y, fz );", "float dotProduct = max( dot( surfaceNormal, sampleNormal ), 0.0 );", "vec4 pixel = textureCube( tCube, sampleNormal );", "total += pixel.xyz * dotProduct;", "}", "}", "gl_FragColor.xyz = total * normFract;", "gl_FragColor.a = 1.0;", "}"].join("\n")
    },
    XG.IBLDiffuseProbeShader = {
        uniforms: {
            tCube: {
                type: "t",
                value: null
            }
        },
        vertexShader: ["varying vec3 vWorldNormal;", "void main() {", "vec4 worldNormal = modelMatrix * vec4( normal, 0.0 );", "vWorldNormal = worldNormal.xyz;", "vec4 mvPosition = modelViewMatrix * vec4( position, 1.0 );", "gl_Position = projectionMatrix * mvPosition;", "}"].join("\n"),
        fragmentShader: ["uniform samplerCube tCube;", "varying vec3 vWorldNormal;", "void main() {", "vec3 surfaceNormal = normalize( vWorldNormal );", "gl_FragColor = textureCube( tCube, surfaceNormal );", "gl_FragColor.xyz *= gl_FragColor.xyz;", "gl_FragColor.a = 1.0;", "}"].join("\n")
    },
    XG.DOFBlurPass1Shader = {
        uniforms: {
            tDiffuse: {
                type: "t",
                value: null
            },
            tBlurAmount: {
                type: "t",
                value: null
            },
            resolution: {
                type: "v2",
                value: new XG.Vector2(1024, 512)
            },
            samplePoints1: {
                type: "fv2",
                value: XG.Math.generateConcentricCircleSamples(7, 6)
            },
            samplePoints2: {
                type: "fv2",
                value: XG.Math.generateConcentricCircleSamples(3, 6)
            }
        },
        vertexShader: XG.ShaderChunk.vertexShaderFullscreenTriangleUV,
        fragmentShader: ["#define PREBAKED_SAMPLES", "#define NUM_PREBAKED_SAMPLES1 49", "#define NUM_PREBAKED_SAMPLES2 9", "#define DL 2.399963229728653", "#define PI 3.141592653589793", "#define PI4 0.7853981633974483", "uniform sampler2D tDiffuse;", "uniform sampler2D tBlurAmount;", "uniform vec2 resolution;", "uniform vec2 samplePoints1[ NUM_PREBAKED_SAMPLES1 ];", "uniform vec2 samplePoints2[ NUM_PREBAKED_SAMPLES2 ];", "varying vec2 vUv;", "#if defined( RGBA_DEPTH )", "float unpackDepth( vec4 rgba ) {", "return clamp( dot( rgba, vec4( 1.0, 1.0/255.0, 1.0/65025.0, 1.0/16581375.0 ) ), 0.0, 1.0 );", "}", "#endif", "#ifdef CONCENTRIC_CIRCLE_SAMPLE", "vec2 mapSquareToDisk( float a, float b ) {", "float r;", "float fi;", "if ( a > -b ) {", "if ( a > b ) {", "r = a;", "fi = PI4 * ( b/a );", "} else {", "r = b;", "fi = PI4 * ( 2.0 - a/b );", "}", "} else {", "if ( a < b ) {", "r = -a;", "fi = PI4 * ( 4.0 + b/a );", "} else {", "r = -b;", "if ( b != 0.0 ) {", "fi = PI4 * ( 6.0 - a/b );", "} else {", "fi = 0.0;", "}", "}", "}", "float u = r * cos( fi );", "float v = r * sin( fi );", "return vec2( u, v );", "}", "#endif", "void main() {", "float centerBias = texture2D( tBlurAmount, vUv ).a;", "vec4 mixed = vec4( 0.0 );", "vec2 pixelRatio = centerBias * 16.0 / resolution;", "#if defined( PREBAKED_SAMPLES )", "for ( int i = 0; i < NUM_PREBAKED_SAMPLES1; i ++ ) {", "vec4 sampleColor = texture2D( tBlurAmount, vUv + samplePoints1[ i ] * pixelRatio );", "mixed += sampleColor;", "}", "#elif defined( CONCENTRIC_CIRCLE_SAMPLES )", "const int samples = 3;", "for ( int i = -samples; i <= samples; i ++ ) {", "for ( int j = -samples; j <= samples; j ++ ) {", "float a = float( j ) / 3.0;", "float b = float( i ) / 3.0;", "vec2 offset = mapSquareToDisk( a, b );", "vec4 sampleColor = texture2D( tBlurAmount, vUv + ( offset * pixelRatio ) );", "mixed += sampleColor;", "}", "}", "#else", "const int samples = 16;", "float dz = 1.0 / float( samples );", "float z = 1.0 - dz / 2.0;", "float l = 0.0;", "for ( int i = 0; i <= samples; i ++ ) {", "float r = sqrt( 1.0 - z );", "float dx = cos( l );", "float dy = sin( l );", "vec4 sampleColor = texture2D( tBlurAmount, vUv + ( vec2( dx, dy ) * pixelRatio ) * r );", "mixed += sampleColor;", "z = z - dz;", "l = l + DL;", "}", "#endif", "mixed.rgb /= mixed.a;", "mixed.a /= float( NUM_PREBAKED_SAMPLES1 );", "mixed.rgb *= mixed.a;", "if ( mixed.a == 0.0 ) mixed.rgb = texture2D( tDiffuse, vUv ).rgb;", "gl_FragColor = vec4( mixed.rgb, mixed.a );", "}"].join("\n")
    },
    XG.DOFBlurPass2Shader = {
        uniforms: {
            tDiffuse: {
                type: "t",
                value: null
            },
            tBlurAmount: {
                type: "t",
                value: null
            },
            resolution: {
                type: "v2",
                value: new XG.Vector2(1024, 512)
            },
            samplePoints: {
                type: "fv2",
                value: XG.Math.generateConcentricCircleSamples(3, 6)
            }
        },
        vertexShader: XG.ShaderChunk.vertexShaderFullscreenTriangleUV,
        fragmentShader: ["#define PREBAKED_SAMPLES", "#define NUM_PREBAKED_SAMPLES 9", "#define DL 2.399963229728653", "#define PI 3.141592653589793", "#define PI4 0.7853981633974483", "uniform sampler2D tDiffuse;", "uniform sampler2D tBlurAmount;", "uniform vec2 resolution;", "uniform vec2 samplePoints[ NUM_PREBAKED_SAMPLES ];", "varying vec2 vUv;", "#if defined( RGBA_DEPTH )", "float unpackDepth( vec4 rgba ) {", "return clamp( dot( rgba, vec4( 1.0, 1.0/255.0, 1.0/65025.0, 1.0/16581375.0 ) ), 0.0, 1.0 );", "}", "#endif", "#ifdef CONCENTRIC_CIRCLE_SAMPLE", "vec2 mapSquareToDisk( float a, float b ) {", "float r;", "float fi;", "if ( a > -b ) {", "if ( a > b ) {", "r = a;", "fi = PI4 * ( b/a );", "} else {", "r = b;", "fi = PI4 * ( 2.0 - a/b );", "}", "} else {", "if ( a < b ) {", "r = -a;", "fi = PI4 * ( 4.0 + b/a );", "} else {", "r = -b;", "if ( b != 0.0 ) {", "fi = PI4 * ( 6.0 - a/b );", "} else {", "fi = 0.0;", "}", "}", "}", "float u = r * cos( fi );", "float v = r * sin( fi );", "return vec2( u, v );", "}", "#endif", "void main() {", "float centerBias = texture2D( tDiffuse, vUv ).a;", "vec4 mixed = vec4( 0.0 );", "vec2 pixelRatio = centerBias * 3.0 / resolution;", "#if defined( PREBAKED_SAMPLES )", "for ( int i = 0; i < NUM_PREBAKED_SAMPLES; i ++ ) {", "vec4 sampleColor = texture2D( tDiffuse, vUv + samplePoints[ i ] * pixelRatio );", "mixed += sampleColor;", "}", "#elif defined( CONCENTRIC_CIRCLE_SAMPLES )", "const int samples = 3;", "for ( int i = -samples; i <= samples; i ++ ) {", "for ( int j = -samples; j <= samples; j ++ ) {", "float a = float( j ) / 3.0;", "float b = float( i ) / 3.0;", "vec2 offset = mapSquareToDisk( a, b );", "vec4 sampleColor = texture2D( tBlurAmount, vUv + ( offset * pixelRatio ) );", "mixed += sampleColor;", "}", "}", "#else", "const int samples = 16;", "float dz = 1.0 / float( samples );", "float z = 1.0 - dz / 2.0;", "float l = 0.0;", "for ( int i = 0; i <= samples; i ++ ) {", "float r = sqrt( 1.0 - z );", "float dx = cos( l );", "float dy = sin( l );", "vec4 sampleColor = texture2D( tBlurAmount, vUv + ( vec2( dx, dy ) * pixelRatio ) * r );", "mixed += sampleColor;", "z = z - dz;", "l = l + DL;", "}", "#endif", "mixed.rgb /= mixed.a;", "if ( mixed.a == 0.0 ) mixed.rgb = texture2D( tDiffuse, vUv ).rgb;", "gl_FragColor = vec4( mixed.rgb, 1.0 );", "}"].join("\n")
    },
    XG.DOFShaderChunk = {
        computeBlurPars: ["#ifdef DOF_PHYSICAL", "uniform float lensAperture;", "uniform float lensFocalLength;", "uniform float lensBlurScale;", "uniform float lensMaxCoc;", "float computeBlurStrength( float pointDepth, float focalDepth ) {", "float coc = abs( lensAperture * ( ( lensFocalLength * ( focalDepth - pointDepth ) ) / ( pointDepth * ( focalDepth - lensFocalLength ) ) ) );", "return min( coc, lensMaxCoc );", "}", "#else", "uniform float focusRampStart;", "uniform float focusRampEnd;", "uniform float maxBlur;", "const float maxBias = 8.0;", "float computeBlurBias( float pointDepth, float focalDepth ) {", "float blurFactor = abs( focalDepth - pointDepth );", "blurFactor *= smoothstep( focusRampStart, focusRampEnd, blurFactor );", "float blurBias = maxBlur * blurFactor;", "blurBias = min( blurBias, maxBias );", "return blurBias;", "}", "#endif"].join("\n")
    },
    XG.DOFBlurAmountShader = {
        defines: {
            DOF_PHYSICAL: !0
        },
        uniforms: XG.UniformsUtils.merge([XG.UniformsLib.fogAtmo, {
            tDepth: {
                type: "t",
                value: null
            },
            tDistance: {
                type: "t",
                value: null
            },
            tDiffuse: {
                type: "t",
                value: null
            },
            resolution: {
                type: "v2",
                value: new XG.Vector2(1920, 1080)
            },
            autoFocus: {
                type: "i",
                value: 1
            },
            autoFocusPoint: {
                type: "v2",
                value: new XG.Vector2(.5, .5)
            },
            focusDistance: {
                type: "f",
                value: 5
            },
            focusRampStart: {
                type: "f",
                value: 2
            },
            focusRampEnd: {
                type: "f",
                value: 8
            },
            maxBlur: {
                type: "f",
                value: 1
            },
            lensFocalLength: {
                type: "f",
                value: 50
            },
            lensAperture: {
                type: "f",
                value: 12.5
            },
            lensBlurScale: {
                type: "f",
                value: 50
            },
            lensMaxCoc: {
                type: "f",
                value: 1
            },
            cameraNearFar: {
                type: "v2",
                value: new XG.Vector2(1, 1e3)
            }
        }]),
        vertexShader: XG.ShaderChunk.vertexShaderFullscreenTriangleUV,
        fragmentShader: [XG.DOFShaderChunk.computeBlurPars, "uniform bool autoFocus;", "uniform vec2 autoFocusPoint;", "uniform float focusDistance;", "uniform vec2 cameraNearFar;", "uniform sampler2D tDepth;", "uniform sampler2D tDistance;", "uniform sampler2D tDiffuse;", "uniform vec2 resolution;", "varying vec2 vUv;", "#if defined( RGBA_DEPTH )", "float unpackDepth( vec4 rgba ) {", "return clamp( dot( rgba, vec4( 1.0, 1.0/255.0, 1.0/65025.0, 1.0/16581375.0 ) ), 0.0, 1.0 );", "}", "float texture2D_bicubic_packed( sampler2D texSampler, vec2 uv, vec2 textureDimensions ) {", "vec2 invTextureDimensions = 1.0 / textureDimensions;", "uv *= textureDimensions;", "vec2 texelCenter   = floor( uv - 0.5 ) + 0.5;", "vec2 fracOffset    = uv - texelCenter;", "vec2 fracOffset_x2 = fracOffset * fracOffset;", "vec2 fracOffset_x3 = fracOffset * fracOffset_x2;", "vec2 weight0 = fracOffset_x2 - 0.5 * ( fracOffset_x3 + fracOffset );", "vec2 weight1 = 1.5 * fracOffset_x3 - 2.5 * fracOffset_x2 + 1.0;", "vec2 weight3 = 0.5 * ( fracOffset_x3 - fracOffset_x2 );", "vec2 weight2 = 1.0 - weight0 - weight1 - weight3;", "vec2 scalingFactor0 = weight0 + weight1;", "vec2 scalingFactor1 = weight2 + weight3;", "vec2 f0 = weight1 / ( weight0 + weight1 );", "vec2 f1 = weight3 / ( weight2 + weight3 );", "vec2 texCoord0 = texelCenter - 1.0 + f0;", "vec2 texCoord1 = texelCenter + 1.0 + f1;", "texCoord0 *= invTextureDimensions;", "texCoord1 *= invTextureDimensions;", "return unpackDepth(texture2D( texSampler, vec2( texCoord0.x, texCoord0.y ) )) * scalingFactor0.x * scalingFactor0.y +", "unpackDepth(texture2D( texSampler, vec2( texCoord1.x, texCoord0.y ) )) * scalingFactor1.x * scalingFactor0.y +", "unpackDepth(texture2D( texSampler, vec2( texCoord0.x, texCoord1.y ) )) * scalingFactor0.x * scalingFactor1.y +", "unpackDepth(texture2D( texSampler, vec2( texCoord1.x, texCoord1.y ) )) * scalingFactor1.x * scalingFactor1.y;", "}", "#endif", "vec4 texture2D_bicubic( sampler2D texSampler, vec2 uv, vec2 textureDimensions ) {", "vec2 invTextureDimensions = 1.0 / textureDimensions;", "uv *= textureDimensions;", "vec2 texelCenter   = floor( uv - 0.5 ) + 0.5;", "vec2 fracOffset    = uv - texelCenter;", "vec2 fracOffset_x2 = fracOffset * fracOffset;", "vec2 fracOffset_x3 = fracOffset * fracOffset_x2;", "vec2 weight0 = fracOffset_x2 - 0.5 * ( fracOffset_x3 + fracOffset );", "vec2 weight1 = 1.5 * fracOffset_x3 - 2.5 * fracOffset_x2 + 1.0;", "vec2 weight3 = 0.5 * ( fracOffset_x3 - fracOffset_x2 );", "vec2 weight2 = 1.0 - weight0 - weight1 - weight3;", "vec2 scalingFactor0 = weight0 + weight1;", "vec2 scalingFactor1 = weight2 + weight3;", "vec2 f0 = weight1 / ( weight0 + weight1 );", "vec2 f1 = weight3 / ( weight2 + weight3 );", "vec2 texCoord0 = texelCenter - 1.0 + f0;", "vec2 texCoord1 = texelCenter + 1.0 + f1;", "texCoord0 *= invTextureDimensions;", "texCoord1 *= invTextureDimensions;", "return texture2D( texSampler, vec2( texCoord0.x, texCoord0.y ) ) * scalingFactor0.x * scalingFactor0.y +", "texture2D( texSampler, vec2( texCoord1.x, texCoord0.y ) ) * scalingFactor1.x * scalingFactor0.y +", "texture2D( texSampler, vec2( texCoord0.x, texCoord1.y ) ) * scalingFactor0.x * scalingFactor1.y +", "texture2D( texSampler, vec2( texCoord1.x, texCoord1.y ) ) * scalingFactor1.x * scalingFactor1.y;", "}", XG.ShaderChunk.fogAtmoFragmentPars, XG.ShaderChunk.linearDepthFragmentPars, "void main() {", "#if defined( RGBA_DEPTH )", "float depth = texture2D_bicubic_packed( tDepth, vUv, resolution );", "#elif defined( FLOAT_DEPTH )", "float depth = texture2D_bicubic( tDepth, vUv, resolution ).w;", "#elif defined( TEXTURE_DEPTH )", "float depth = texture2D( tDepth, vUv ).x * 2.0 - 1.0;", "#endif", "depth = linearizeDepth( depth, cameraNearFar );", "float zFocusDistance;", "if ( autoFocus ) {", "zFocusDistance = texture2D( tDistance, autoFocusPoint ).x;", "} else {", "zFocusDistance = focusDistance;", "}", "#ifdef DOF_PHYSICAL", "float blurAmount = computeBlurStrength( lensBlurScale * depth, lensBlurScale * zFocusDistance );", "#else", "float blurAmount = computeBlurBias( depth, zFocusDistance );", "#endif", "vec3 color = texture2D_bicubic( tDiffuse, vUv, resolution ).rgb;", "#ifdef FOG_ENABLED", "color = addFog( color, depth );", "#endif", "gl_FragColor = vec4( color * blurAmount, blurAmount );", "}"].join("\n")
    },
    XG.DepthOfFieldShader = {
        uniforms: {
            tDiffuse: {
                type: "t",
                value: null
            },
            tDepth: {
                type: "t",
                value: null
            },
            tBlur: {
                type: "t",
                value: null
            },
            tDistance: {
                type: "t",
                value: null
            },
            focusDistance: {
                type: "f",
                value: 5
            },
            focusRampStart: {
                type: "f",
                value: 2
            },
            focusRampEnd: {
                type: "f",
                value: 8
            },
            cameraNearFar: {
                type: "v2",
                value: new XG.Vector2(1, 1e3)
            },
            maxBlur: {
                type: "f",
                value: 1
            },
            blurSize: {
                type: "v2",
                value: new XG.Vector2(1024, 512)
            },
            autoFocus: {
                type: "i",
                value: 1
            },
            autoFocusPoint: {
                type: "v2",
                value: new XG.Vector2(.5, .5)
            }
        },
        vertexShader: XG.ShaderChunk.vertexShaderFullscreenTriangleUV,
        fragmentShader: ["uniform bool autoFocus;", "uniform vec2 autoFocusPoint;", "uniform float focusDistance;", "uniform float focusRampStart;", "uniform float focusRampEnd;", "uniform vec2 cameraNearFar;", "uniform float maxBlur;", "uniform vec2 blurSize;", "uniform sampler2D tDiffuse;", "uniform sampler2D tBlur;", "uniform sampler2D tDepth;", "uniform sampler2D tDistance;", "varying vec2 vUv;", "const float maxBias = 3.0;", XG.ShaderChunk.linearDepthFragmentPars, "#if defined( RGBA_DEPTH )", "float unpackDepth( vec4 rgba ) {", "return clamp( dot( rgba, vec4( 1.0, 1.0/255.0, 1.0/65025.0, 1.0/16581375.0 ) ), 0.0, 1.0 );", "}", "#endif", "void main() {", "#if defined( RGBA_DEPTH )", "vec4 packedDepth = texture2D( tDepth, vUv );", "float depth = unpackDepth( packedDepth );", "#elif defined( FLOAT_DEPTH )", "float depth = texture2D( tDepth, vUv ).w;", "#elif defined( TEXTURE_DEPTH )", "float depth = texture2D( tDepth, vUv ).x * 2.0 - 1.0;", "#endif", "depth = linearizeDepth( depth, cameraNearFar );", "float zFocusDistance;", "if ( autoFocus ) {", "zFocusDistance = texture2D( tDistance, autoFocusPoint ).x;", "} else {", "zFocusDistance = focusDistance;", "}", "float blurFactor = abs( zFocusDistance - depth );", "#ifdef DOF_DEBUG", "vec4 debugColor = vec4( 1.0 );", "if ( blurFactor < 0.1 ) {", "debugColor = vec4( 1.0, 0.0, 0.0, 1.0 );", "}", "if ( autoFocus && any( lessThan( abs( vUv - autoFocusPoint ), 0.001 * vec2( 1.0, 2.0 ) ) ) ) {", "debugColor *= vec4( 0.0, 0.0, 0.0, 1.0 );", "}", "#endif", "blurFactor *= smoothstep( focusRampStart, focusRampEnd, blurFactor );", "float bias = maxBlur * blurFactor;", "bias = min( bias, maxBias );", "float blurStep = 10.0 * maxBlur;", "float dx = blurStep / blurSize.x;", "float dy = blurStep / blurSize.y;", "vec4 blur0 = texture2D( tBlur, vUv, bias );", "vec4 blur1 = texture2D( tBlur, vUv + vec2( -dx, -dy ), bias );", "vec4 blur2 = texture2D( tBlur, vUv + vec2(  dx,  dy ), bias );", "vec4 blur3 = texture2D( tBlur, vUv + vec2( -dx,  dy ), bias  );", "vec4 blur4 = texture2D( tBlur, vUv + vec2(  dx, -dy ), bias  );", "vec4 blur = ( blur0 + blur1 + blur2 + blur3 + blur4 ) * 0.2;", "vec4 sharp = texture2D( tDiffuse, vUv );", "vec4 mixed = mix( sharp, blur, min( bias, 1.0 ) );", "gl_FragColor = mixed;", "gl_FragColor.a = 1.0;", "#ifdef DOF_DEBUG", "gl_FragColor *= debugColor;", "#endif", "}"].join("\n")
    },
    XG.DistanceShader = {
        uniforms: {
            tDepth: {
                type: "t",
                value: null
            },
            tDistance: {
                type: "t",
                value: null
            },
            cameraNearFar: {
                type: "v2",
                value: new XG.Vector2(1, 1e3)
            },
            persistence: {
                type: "f",
                value: .75
            },
            samplePoint: {
                type: "v2",
                value: new XG.Vector2(.5, .5)
            }
        },
        vertexShader: XG.ShaderChunk.vertexShaderFullscreenTriangleUV,
        fragmentShader: ["uniform vec2 cameraNearFar;", "uniform float persistence;", "uniform vec2 samplePoint;", "uniform sampler2D tDepth;", "uniform sampler2D tDistance;", "varying vec2 vUv;", XG.ShaderChunk.linearDepthFragmentPars, "#if defined( RGBA_DEPTH )", "float unpackDepth( vec4 rgba ) {", "return clamp( dot( rgba, vec4( 1.0, 1.0/255.0, 1.0/65025.0, 1.0/16581375.0 ) ), 0.0, 1.0 );", "}", "#endif", "void main() {", "#if defined( RGBA_DEPTH )", "vec4 packedDepth = texture2D( tDepth, samplePoint );", "float depth = unpackDepth( packedDepth );", "#elif defined( FLOAT_DEPTH )", "float depth = texture2D( tDepth, samplePoint ).w;", "#elif defined( TEXTURE_DEPTH )", "float depth = texture2D( tDepth, samplePoint ).x * 2.0 - 1.0;", "#endif", "depth = linearizeDepth( depth, cameraNearFar );", "float oldDepth = texture2D( tDistance, samplePoint ).x;", "depth = mix( depth, oldDepth, persistence );", "gl_FragColor = vec4( depth );", "gl_FragColor.a = 1.0;", "}"].join("\n")
    },
    XG.ChromaticAberrationShader = {
        uniforms: {
            tDiffuse: {
                type: "t",
                value: null
            },
            amount: {
                type: "f",
                value: .005
            },
            angle: {
                type: "f",
                value: 0
            }
        },
        vertexShader: XG.ShaderChunk.vertexShaderFullscreenTriangleUV,
        fragmentShader: ["uniform sampler2D tDiffuse;", "uniform float amount;", "uniform float angle;", "varying vec2 vUv;", "void main() {", "vec2 offset = amount * ( length( vUv - 0.5 ) + 0.01 ) * vec2( cos( angle ), sin( angle ) );", "vec4 cr = texture2D( tDiffuse, vUv + offset );", "vec4 cga = texture2D( tDiffuse, vUv );", "vec4 cb = texture2D( tDiffuse, vUv - offset );", "gl_FragColor = vec4( cr.r, cga.g, cb.b, cga.a );", "}"].join("\n")
    },
    XG.CLUTShader = {
        defines: {
            LINEAR_FILTER: 1
        },
        uniforms: {
            tDiffuse: {
                type: "t",
                value: null
            },
            tCLUT: {
                type: "t",
                value: null
            },
            cubeSize: {
                type: "f",
                value: 64
            },
            texSize: {
                type: "f",
                value: 512
            }
        },
        vertexShader: XG.ShaderChunk.vertexShaderFullscreenTriangleUV,
        fragmentShader: ["uniform sampler2D tDiffuse;", "uniform sampler2D tCLUT;", "uniform float cubeSize;", "uniform float texSize;", "varying vec2 vUv;", "#ifdef LINEAR_FILTER", "vec4 subsample( sampler2D tex, float pixelR, float pixelG, float pixelB, float size, float nPixels ) {", "float linearPixelIndex = pixelB * size * size + pixelG * size + pixelR;", "float xPixelIndex = mod( linearPixelIndex, nPixels );", "float yPixelIndex = floor( linearPixelIndex / nPixels );", "vec4 outColor = texture2D( tex, vec2( xPixelIndex, yPixelIndex ) / nPixels );", "return outColor;", "}", "vec4 sampleAs3DTextureLinear( sampler2D tex, vec3 texCoord, float size, float nPixels ) {", "float n = size - 1.0;", "vec3 pixel = texCoord.rgb * n;", "vec3 pixelMin = floor( pixel );", "vec3 pixelMax = ceil( pixel );", "vec4 RminGminBmin = subsample( tex, pixelMin.r, pixelMin.g, pixelMin.b, size, nPixels );", "vec4 RminGminBmax = subsample( tex, pixelMin.r, pixelMin.g, pixelMax.b, size, nPixels );", "vec4 RminGmaxBmin = subsample( tex, pixelMin.r, pixelMax.g, pixelMin.b, size, nPixels );", "vec4 RminGmaxBmax = subsample( tex, pixelMin.r, pixelMax.g, pixelMax.b, size, nPixels );", "vec4 RmaxGminBmin = subsample( tex, pixelMax.r, pixelMin.g, pixelMin.b, size, nPixels );", "vec4 RmaxGminBmax = subsample( tex, pixelMax.r, pixelMin.g, pixelMax.b, size, nPixels );", "vec4 RmaxGmaxBmin = subsample( tex, pixelMax.r, pixelMax.g, pixelMin.b, size, nPixels );", "vec4 RmaxGmaxBmax = subsample( tex, pixelMax.r, pixelMax.g, pixelMax.b, size, nPixels );", "vec3 t = pixel - pixelMin;", "RminGminBmin = mix( RminGminBmin, RminGminBmax, t.b );", "RminGmaxBmin = mix( RminGmaxBmin, RminGmaxBmax, t.b );", "RmaxGminBmin = mix( RmaxGminBmin, RmaxGminBmax, t.b );", "RmaxGmaxBmin = mix( RmaxGmaxBmin, RmaxGmaxBmax, t.b );", "RminGminBmin = mix( RminGminBmin, RminGmaxBmin, t.g );", "RmaxGminBmin = mix( RmaxGminBmin, RmaxGmaxBmin, t.g );", "RminGminBmin = mix( RminGminBmin, RmaxGminBmin, t.r );", "return RminGminBmin;", "}", "#else", "vec4 sampleAs3DTextureNearest( sampler2D tex, vec3 texCoord, float size, float nPixels ) {", "float n = size - 1.0;", "vec3 pixel = floor( texCoord.rgb * n );", "float linearPixelIndex = pixel.b * size * size + pixel.g * size + pixel.r;", "float xPixelIndex = mod( linearPixelIndex, nPixels );", "float yPixelIndex = floor( linearPixelIndex / nPixels );", "vec4 outColor = texture2D( tex, vec2( xPixelIndex, yPixelIndex ) / nPixels );", "return outColor;", "}", "#endif", "void main() {", "vec4 srcColor = texture2D( tDiffuse, vUv );", "#ifdef LINEAR_FILTER", "vec4 dstColor = sampleAs3DTextureLinear( tCLUT, srcColor.rgb, cubeSize, texSize );", "#else", "vec4 dstColor = sampleAs3DTextureNearest( tCLUT, srcColor.rgb, cubeSize, texSize );", "#endif", "gl_FragColor = vec4( dstColor.rgb, srcColor.a );", "}"].join("\n")
    },
    XG.SpriteShader = {
        defines: {
            BILLBOARD: !1,
            SDF: !1,
            FOG: !1,
            ANTIALIAS: !1,
            ALPHATEST: .5
        },
        extensions: {
            OES_standard_derivatives: !0
        },
        uniforms: {
            map: {
                type: "t",
                value: null
            },
            alphaTest: {
                type: "f",
                value: .5
            },
            epsilon: {
                type: "f",
                value: .1
            },
            fogDensity: {
                type: "f",
                value: .015
            },
            fogColor: {
                type: "c",
                value: new XG.Color(0)
            },
            baseColor: {
                type: "c",
                value: new XG.Color(16777215)
            }
        },
        vertexShader: ["attribute vec3 color;", "attribute vec3 offset;", "attribute vec2 scale;", "varying vec2 vUv;", "varying vec3 vColor;", "void main() {", "vUv = uv;", "vColor = color;", "#ifdef BILLBOARD", "vec4 tmpPosition = modelViewMatrix * vec4( offset, 1.0 ) + vec4( position * vec3( scale, 1.0 ), 0.0 );", "gl_Position = projectionMatrix * tmpPosition;", "#else", "vec3 spritePosition = position * vec3( scale, 1.0 ) + offset;", "vec4 mvPosition = modelViewMatrix * vec4( spritePosition, 1.0 );", "gl_Position = projectionMatrix * mvPosition;", "#endif", "}"].join("\n"),
        fragmentShader: ["uniform sampler2D map;", "uniform float alphaTest;", "uniform float epsilon;", "uniform float fogDensity;", "uniform vec3 fogColor;", "uniform vec3 baseColor;", "varying vec2 vUv;", "varying vec3 vColor;", "void main() {", "vec4 texture = texture2D( map, vUv );", "#ifdef SDF", "#ifdef GL_OES_standard_derivatives", "float w = clamp( 200.0 * epsilon * ( abs( dFdx( vUv.x ) ) + abs( dFdy( vUv.y ) ) ), 0.0, 0.5 );", "#else", "float w = epsilon;", "#endif", "float alpha = smoothstep( 0.5 - w, 0.5 + w, texture.r );", "alpha = pow( alpha, 1.0/2.2 );", "if ( alpha < alphaTest ) discard;", "#ifdef ANTIALIAS", "gl_FragColor = vec4( baseColor * vColor, alpha );", "#else", "gl_FragColor = vec4( baseColor * vColor, 1.0 );", "#endif", "#else", "float alpha = texture.a;", "#ifdef ALPHATEST", "if ( alpha < alphaTest ) discard;", "#endif", "gl_FragColor = vec4( baseColor * vColor * texture.rgb, 1.0 );", "#endif", "#ifdef FOG", "float depth = gl_FragCoord.z / gl_FragCoord.w;", "const float LOG2 = 1.442695;", "float fogFactor = exp2( - fogDensity * fogDensity * depth * depth * LOG2 );", "fogFactor = 1.0 - clamp( fogFactor, 0.0, 1.0 );", "gl_FragColor = mix( gl_FragColor, vec4( fogColor, gl_FragColor.w ), fogFactor );", "#endif", "}"].join("\n")
    },
    XG.ShadowMapPlugin = function () {
        function e(e, t) {
            var r = new XG.DirectionalLight;
            r.isVirtual = !0,
                r.onlyShadow = !0,
                r.castShadow = !0,
                r.shadowCameraNear = e.shadowCameraNear,
                r.shadowCameraFar = e.shadowCameraFar,
                r.shadowCameraLeft = e.shadowCameraLeft,
                r.shadowCameraRight = e.shadowCameraRight,
                r.shadowCameraBottom = e.shadowCameraBottom,
                r.shadowCameraTop = e.shadowCameraTop,
                r.shadowCameraVisible = e.shadowCameraVisible,
                r.shadowDarkness = e.shadowDarkness,
                r.shadowBias = e.shadowCascadeBias[t],
                r.shadowMapWidth = e.shadowCascadeWidth[t],
                r.shadowMapHeight = e.shadowCascadeHeight[t],
                r.properties.pointsWorld = [],
                r.properties.pointsFrustum = [];
            for (var a = r.properties.pointsWorld, i = r.properties.pointsFrustum, o = 0; 8 > o; o++)
                a[o] = new XG.Vector3,
                    i[o] = new XG.Vector3;
            var n = e.shadowCascadeNearZ[t]
                , s = e.shadowCascadeFarZ[t];
            return i[0].set(-1, -1, n),
                i[1].set(1, -1, n),
                i[2].set(-1, 1, n),
                i[3].set(1, 1, n),
                i[4].set(-1, -1, s),
                i[5].set(1, -1, s),
                i[6].set(-1, 1, s),
                i[7].set(1, 1, s),
                r
        }
        function t(e, t) {
            var r = e.shadowCascadeArray[t];
            r.position.copy(e.position),
                r.target.position.copy(e.target.position),
                r.lookAt(r.target.position),
                r.shadowCameraVisible = e.shadowCameraVisible,
                r.shadowDarkness = e.shadowDarkness,
                r.shadowBias = e.shadowCascadeBias[t];
            var a = e.shadowCascadeNearZ[t]
                , i = e.shadowCascadeFarZ[t]
                , o = r.properties.pointsFrustum;
            o[0].setZ(a),
                o[1].setZ(a),
                o[2].setZ(a),
                o[3].setZ(a),
                o[4].setZ(i),
                o[5].setZ(i),
                o[6].setZ(i),
                o[7].setZ(i)
        }
        function r(e, t) {
            var r = t.properties
                , a = r.shadowCamera
                , i = r.pointsFrustum
                , o = r.pointsWorld;
            f.set(1 / 0, 1 / 0, 1 / 0),
                p.set(-1 / 0, -1 / 0, -1 / 0);
            for (var n = f.data, s = p.data, l = XG.ShadowMapPlugin.__projector, h = 0; 8 > h; h++) {
                var d = o[h]
                    , u = d.data;
                d.copy(i[h]),
                    l.unprojectVector(d, e),
                    a.matrixWorldInverse.multiplyVector3(d),
                    u[0] < n[0] && (n[0] = u[0]),
                    u[0] > s[0] && (s[0] = u[0]),
                    u[1] < n[1] && (n[1] = u[1]),
                    u[1] > s[1] && (s[1] = u[1]),
                    u[2] < n[2] && (n[2] = u[2]),
                    u[2] > s[2] && (s[2] = u[2])
            }
            a.left = n[0],
                a.right = s[0],
                a.top = s[1],
                a.bottom = n[1],
                a.updateProjectionMatrix()
        }
        var a, i, o, n, s, l, h, d, u = new XG.Frustum, c = new XG.Matrix4, f = new XG.Vector3, p = new XG.Vector3, m = [new XG.Vector3(0, -1, 0), new XG.Vector3(0, -1, 0), new XG.Vector3(0, 0, 1), new XG.Vector3(0, 0, -1), new XG.Vector3(0, -1, 0), new XG.Vector3(0, -1, 0)], v = [new XG.Vector3(1, 0, 0), new XG.Vector3(-1, 0, 0), new XG.Vector3(0, 1, 0), new XG.Vector3(0, -1, 0), new XG.Vector3(0, 0, 1), new XG.Vector3(0, 0, -1)], g = {};
        this.init = function (e) {
            a = e.context,
                i = e;
            var t = XG.ShaderLib.depthRGBA;
            d = XG.UniformsUtils.clone(t.uniforms),
                d.slopeScale.value = i.shadowMapSlopeScale,
                d.slopeBias.value = i.shadowMapSlopeBias,
                d.slopeMax.value = i.shadowMapSlopeMax;
            var r = i.shadowMapSlopeDepthBias && i.supportsStandardDerivatives()
                , u = {
                    SLOPE_DEPTH_BIAS: r
                }
                , c = {
                    SLOPE_DEPTH_BIAS: r,
                    SPRITE: !0,
                    SDF: !0
                }
                , f = {
                    OES_standard_derivatives: r
                }
                , p = {
                    OES_standard_derivatives: !0
                }
                , m = t.fragmentShader
                , v = t.vertexShader;
            o = new XG.ShaderMaterial({
                fragmentShader: m,
                vertexShader: v,
                uniforms: d,
                defines: u,
                extensions: f
            }),
                n = new XG.ShaderMaterial({
                    fragmentShader: m,
                    vertexShader: v,
                    uniforms: d,
                    defines: u,
                    extensions: f,
                    morphTargets: !0
                }),
                s = new XG.ShaderMaterial({
                    fragmentShader: m,
                    vertexShader: v,
                    uniforms: d,
                    defines: u,
                    extensions: f,
                    skinning: !0
                }),
                l = new XG.ShaderMaterial({
                    fragmentShader: m,
                    vertexShader: v,
                    uniforms: d,
                    defines: u,
                    extensions: f,
                    morphTargets: !0,
                    skinning: !0
                }),
                h = new XG.ShaderMaterial({
                    fragmentShader: m,
                    vertexShader: v,
                    uniforms: d,
                    defines: c,
                    extensions: p
                }),
                o._shadowPass = !0,
                n._shadowPass = !0,
                s._shadowPass = !0,
                l._shadowPass = !0,
                h._shadowPass = !0
        }
            ,
            this.render = function (e, t) {
                i.shadowMapEnabled && i.shadowMapAutoUpdate && this.update(e, t)
            }
            ,
            this.update = function (f, p) {
                var S, x, G, M, y, w, D, X, C, A, _, T, b, P, L, E = [], F = 0, R = null, U = null, N = i.supportsDepthTextures() && i.shadowMapUseDepthTextures;
                a.clearColor(1, 1, 1, 1),
                    a.disable(a.BLEND);
                var I;
                for (I = i.shadowMapCullFace === XG.CullFaceFront ? XG.BackSide : i.shadowMapCullFace === XG.CullFaceBack ? XG.FrontSide : XG.DoubleSide,
                    i.setDepthTest(!0),
                    N && a.colorMask(!1, !1, !1, !1),
                    S = 0,
                    x = f.__lights.length; x > S; S++)
                    if (b = f.__lights[S],
                        b.castShadow)
                        if ((b instanceof XG.DirectionalLight || b instanceof XG.DayLight || b instanceof XG.DayLightCube) && b.shadowCascade)
                            for (y = 0; y < b.shadowCascadeCount; y++) {
                                var B;
                                if (b.shadowCascadeArray[y])
                                    B = b.shadowCascadeArray[y];
                                else {
                                    B = e(b, y),
                                        B.originalCamera = p;
                                    var O = new XG.Gyroscope;
                                    O.position = b.shadowCascadeOffset,
                                        O.add(B),
                                        O.add(B.target),
                                        p.add(O),
                                        b.shadowCascadeArray[y] = B,
                                        console.log("Created virtualLight", B)
                                }
                                t(b, y),
                                    E[F] = B,
                                    F++
                            }
                        else
                            E[F] = b,
                                F++;
                for (i.shadowMapSlopeDepthBias && (N ? i.setPolygonOffset(!0, 1.5, 10) : (d.slopeScale.value = i.shadowMapSlopeScale,
                    d.slopeBias.value = i.shadowMapSlopeBias,
                    d.slopeMax.value = i.shadowMapSlopeMax)),
                    S = 0,
                    x = E.length; x > S; S++) {
                    if (b = E[S],
                        P = b.properties,
                        !P.shadowMap) {
                        var k = i.shadowMapType === XG.PCFShadowMap ? XG.LinearFilter : XG.NearestFilter
                            , V = N ? XG.RGBFormat : XG.RGBAFormat
                            , H = i.shadowMapDepthTextureType
                            , z = {
                                minFilter: k,
                                magFilter: k,
                                format: V,
                                stencilBuffer: !1,
                                useDepthTexture: N,
                                depthTextureType: H
                            };
                        P.shadowMap = new XG.RenderTarget(b.shadowMapWidth, b.shadowMapHeight, z),
                            P.shadowMap.generateMipmaps = !1,
                            P.shadowMapPars = new XG.Vector4(b.shadowMapWidth, b.shadowMapHeight, b.shadowDarkness, b.shadowBias),
                            P.shadowMatrixForward = new XG.Matrix4
                    }
                    if (!P.shadowCamera) {
                        var W = b.shadowMapWidth / b.shadowMapHeight;
                        if (b instanceof XG.SpotLight)
                            X = new XG.PerspectiveCamera(b.shadowCameraFov, W, b.shadowCameraNear, b.shadowCameraFar);
                        else if (b instanceof XG.DirectionalLight || b instanceof XG.DayLight || b instanceof XG.DayLightCube)
                            X = new XG.OrthographicCamera(b.shadowCameraLeft, b.shadowCameraRight, b.shadowCameraTop, b.shadowCameraBottom, b.shadowCameraNear, b.shadowCameraFar);
                        else if (b instanceof XG.AreaLight)
                            X = b.shadowCameraOrtho ? new XG.OrthographicCamera(b.shadowCameraLeft, b.shadowCameraRight, b.shadowCameraTop, b.shadowCameraBottom, b.shadowCameraNear, b.shadowCameraFar) : new XG.PerspectiveCamera(b.shadowCameraFov, W, b.shadowCameraNear, b.shadowCameraFar);
                        else {
                            if (!(b instanceof XG.SphereLight)) {
                                console.error("XG:ShadowMapPlugin: Unsupported light type for shadow");
                                continue
                            }
                            X = [];
                            for (var j = 0; 6 > j; j++) {
                                var q = new XG.PerspectiveCamera(90, W, b.shadowCameraNear, b.shadowCameraFar);
                                q.up.copy(m[j]),
                                    q.lookAt(v[j]),
                                    X[j] = q
                            }
                        }
                        P.shadowCamera = X,
                            b instanceof XG.SphereLight || (f.add(X),
                                i.autoUpdateScene && f.updateMatrixWorld())
                    }
                    if (w = P.shadowMap,
                        X = P.shadowCamera,
                        D = P.shadowMatrixForward,
                        P.shadowCamera instanceof Array && void 0 !== b.forwardShadowSide) {
                        var K = b.forwardShadowSide;
                        X = P.shadowCamera[K],
                            X.position.copy(b.matrixWorld.getPosition())
                    } else
                        X.position.copy(b.matrixWorld.getPosition()),
                            X.lookAt(b.target.matrixWorld.getPosition());
                    for (X.updateMatrixWorld(),
                        X.matrixWorldInverse.getInverse(X.matrixWorld),
                        b.isVirtual && B.originalCamera == p && r(p, b),
                        b.cameraHelper && (b.cameraHelper.visible = b.shadowCameraVisible),
                        b.shadowCameraVisible && b.cameraHelper.update(),
                        D.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1),
                        D.multiplySelf(X.projectionMatrix),
                        D.multiplySelf(X.matrixWorldInverse),
                        c.multiply(X.projectionMatrix, X.matrixWorldInverse),
                        u.setFromMatrix(c),
                        i.setRenderTarget(w),
                        i.clear(),
                        L = f.__webglObjects,
                        G = 0,
                        M = L.length; M > G; G++)
                        _ = L[G],
                            T = _.object,
                            C = _.geometry,
                            _.render = !1,
                            T.visible && T.castShadow && ((T instanceof XG.Mesh || T instanceof XG.Particles) && T.frustumCulled && !u.contains(T, C) || (T._modelViewMatrix.multiply(X.matrixWorldInverse, T.matrixWorld),
                                _.render = !0));
                    var Z, Y, Q, J;
                    for (G = 0,
                        M = L.length; M > G; G++)
                        if (_ = L[G],
                            _.render && (T = _.object,
                                C = _.geometry,
                                J = C instanceof XG.SpriteGeometry,
                                Z = J || _.transparent && _.transparent.forceShadow ? _.transparent : _.opaque,
                                Z && Z.visible)) {
                            if (Y = C.morphTargets.length > 0 && Z.morphTargets,
                                Q = T instanceof XG.SkinnedMesh && Z.skinning,
                                T.customDepthMaterial)
                                A = T.customDepthMaterial;
                            else if (Q)
                                void 0 === g[Z.id] ? (A = Y ? l : s,
                                    g[Z.id] = A.clone(),
                                    g[Z.id]._shadowPass = !0) : A = g[Z.id];
                            else if (Y)
                                A = n;
                            else if (J) {
                                A = h;
                                var $ = A.uniforms
                                    , et = Z.uniforms;
                                $.map.value = et.map.value,
                                    $.alphaTest.value = et.alphaTest.value,
                                    $.epsilon.value = et.epsilon.value
                            } else
                                A = o;
                            A.side = J ? XG.DoubleSide : I,
                                i.setMaterialFaces(A),
                                i.setProgram(X, f.__lights, R, U, A, T, C),
                                i.renderGeometry(A, C, T)
                        }
                    for (L = f.__webglObjectsImmediate,
                        G = 0,
                        M = L.length; M > G; G++)
                        _ = L[G],
                            T = _.object,
                            T.visible && T.castShadow && (u.contains(T, T) || !T.frustumCulled) && (T._modelViewMatrix.multiply(X.matrixWorldInverse, T.matrixWorld),
                                i.renderImmediateObject(X, f.__lights, R, o, T))
                }
                var tt = i.getClearColor()
                    , rt = i.getClearAlpha();
                a.clearColor(tt.r, tt.g, tt.b, rt),
                    a.enable(a.BLEND),
                    N && a.colorMask(!0, !0, !0, !0)
            }
    }
    ,
    XG.ShadowMapPlugin.__projector = new XG.Projector,
    XG.TexturePass = function (e, t) {
        var r = XG.CopyShader;
        this.uniforms = XG.UniformsUtils.clone(r.uniforms),
            this.uniforms.opacity.value = void 0 !== t ? t : 1,
            this.uniforms.tDiffuse.value = e,
            this.material = new XG.ShaderMaterial({
                uniforms: this.uniforms,
                vertexShader: r.vertexShader,
                fragmentShader: r.fragmentShader
            }),
            this.enabled = !0,
            this.needsSwap = !1
    }
    ,
    XG.TexturePass.prototype = {
        render: function (e, t, r) {
            XG.EffectComposer.quad.materials[0] = this.material,
                e.render(XG.EffectComposer.scene, XG.EffectComposer.camera, r)
        }
    },
    XG.ShaderPass = function (e, t) {
        this.textureID = void 0 !== t ? t : "tDiffuse",
            this.uniforms = XG.UniformsUtils.clone(e.uniforms),
            this.material = new XG.ShaderMaterial({
                uniforms: this.uniforms,
                vertexShader: e.vertexShader,
                fragmentShader: e.fragmentShader,
                defines: XG.UniformsUtils.cloneDefines(e.defines)
            }),
            this.renderToScreen = !1,
            this.enabled = !0,
            this.needsSwap = !0,
            this.clear = !1
    }
    ,
    XG.ShaderPass.prototype = {
        render: function (e, t, r) {
            this.uniforms[this.textureID] && (this.uniforms[this.textureID].value = r),
                XG.EffectComposer.quad.materials[0] = this.material,
                this.renderToScreen ? e.render(XG.EffectComposer.scene, XG.EffectComposer.camera) : e.render(XG.EffectComposer.scene, XG.EffectComposer.camera, t, this.clear)
        }
    },
    XG.SavePass = function (e) {
        var t = XG.CopyShader;
        this.textureID = "tDiffuse",
            this.uniforms = XG.UniformsUtils.clone(t.uniforms),
            this.material = new XG.ShaderMaterial({
                uniforms: this.uniforms,
                vertexShader: t.vertexShader,
                fragmentShader: t.fragmentShader
            }),
            this.renderTarget = e,
            void 0 === this.renderTarget && (this.renderTargetParameters = {
                minFilter: XG.LinearFilter,
                magFilter: XG.LinearFilter,
                format: XG.RGBAFormat,
                stencilBuffer: !1
            },
                this.renderTarget = new XG.RenderTarget(window.innerWidth, window.innerHeight, this.renderTargetParameters)),
            this.enabled = !0,
            this.needsSwap = !1,
            this.clear = !1
    }
    ,
    XG.SavePass.prototype = {
        render: function (e, t, r) {
            this.uniforms[this.textureID] && (this.uniforms[this.textureID].value = r),
                XG.EffectComposer.quad.materials[0] = this.material,
                e.render(XG.EffectComposer.scene, XG.EffectComposer.camera, this.renderTarget, this.clear)
        }
    },
    XG.RenderPass = function (e, t, r, a) {
        this.scene = e,
            this.camera = t,
            this.clearColor = r,
            this.clearAlpha = void 0 !== a ? a : 1,
            this.oldClearColor = new XG.Color,
            this.oldClearAlpha = 1,
            this.enabled = !0,
            this.clear = !0,
            this.needsSwap = !1
    }
    ,
    XG.RenderPass.prototype = {
        render: function (e, t, r) {
            this.clearColor && (this.oldClearColor.copy(e.getClearColor()),
                this.oldClearAlpha = e.getClearAlpha(),
                e.setClearColor(this.clearColor, this.clearAlpha)),
                e.render(this.scene, this.camera, r, this.clear),
                this.clearColor && e.setClearColor(this.oldClearColor, this.oldClearAlpha)
        }
    },
    XG.MaskPass = function (e, t) {
        this.scene = e,
            this.camera = t,
            this.enabled = !0,
            this.clear = !0,
            this.needsSwap = !1,
            this.inverse = !1
    }
    ,
    XG.MaskPass.prototype = {
        render: function (e, t, r) {
            var a = e.context;
            a.colorMask(!1, !1, !1, !1),
                a.depthMask(!1);
            var i, o;
            this.inverse ? (i = 0,
                o = 1) : (i = 1,
                    o = 0),
                a.enable(a.STENCIL_TEST),
                a.stencilOp(a.REPLACE, a.REPLACE, a.REPLACE),
                a.stencilFunc(a.ALWAYS, i, 4294967295),
                a.clearStencil(o),
                e.render(this.scene, this.camera, r, this.clear),
                e.render(this.scene, this.camera, t, this.clear),
                a.colorMask(!0, !0, !0, !0),
                a.depthMask(!0),
                a.stencilFunc(a.EQUAL, 1, 4294967295),
                a.stencilOp(a.KEEP, a.KEEP, a.KEEP)
        }
    },
    XG.ClearMaskPass = function () {
        this.enabled = !0
    }
    ,
    XG.ClearMaskPass.prototype = {
        render: function (e) {
            var t = e.context;
            t.disable(t.STENCIL_TEST)
        }
    },
    XG.BloomPass = function (e, t, r, a) {
        e = void 0 !== e ? e : 1,
            t = void 0 !== t ? t : 25,
            r = void 0 !== r ? r : 4,
            a = void 0 !== a ? a : 256;
        var i = {
            minFilter: XG.LinearFilter,
            magFilter: XG.LinearFilter,
            format: XG.RGBAFormat
        };
        this.renderTargetX = new XG.RenderTarget(a, a, i),
            this.renderTargetY = new XG.RenderTarget(a, a, i);
        var o = XG.CopyShader;
        this.copyUniforms = XG.UniformsUtils.clone(o.uniforms),
            this.copyUniforms.opacity.value = e,
            this.materialCopy = new XG.ShaderMaterial({
                uniforms: this.copyUniforms,
                vertexShader: o.vertexShader,
                fragmentShader: o.fragmentShader,
                blending: XG.AdditiveBlending,
                transparent: !0
            });
        var n = XG.ConvolutionShader;
        this.convolutionUniforms = XG.UniformsUtils.clone(n.uniforms),
            this.convolutionUniforms.uImageIncrement.value = XG.BloomPass.blurx,
            this.convolutionUniforms.cKernel.value = XG.ConvolutionShader.buildKernel(r),
            this.materialConvolution = new XG.ShaderMaterial({
                uniforms: this.convolutionUniforms,
                vertexShader: n.vertexShader,
                fragmentShader: n.fragmentShader,
                defines: {
                    KERNEL_SIZE_FLOAT: t.toFixed(1),
                    KERNEL_SIZE_INT: t.toFixed(0)
                }
            }),
            this.enabled = !0,
            this.needsSwap = !1,
            this.clear = !1
    }
    ,
    XG.BloomPass.prototype = {
        render: function (e, t, r, a, i) {
            i && e.context.disable(e.context.STENCIL_TEST),
                XG.EffectComposer.quad.materials[0] = this.materialConvolution,
                this.convolutionUniforms.tDiffuse.value = r,
                this.convolutionUniforms.uImageIncrement.value = XG.BloomPass.blurX,
                e.render(XG.EffectComposer.scene, XG.EffectComposer.camera, this.renderTargetX, !0),
                this.convolutionUniforms.tDiffuse.value = this.renderTargetX,
                this.convolutionUniforms.uImageIncrement.value = XG.BloomPass.blurY,
                e.render(XG.EffectComposer.scene, XG.EffectComposer.camera, this.renderTargetY, !0),
                XG.EffectComposer.quad.materials[0] = this.materialCopy,
                this.copyUniforms.tDiffuse.value = this.renderTargetY,
                i && e.context.enable(e.context.STENCIL_TEST),
                e.render(XG.EffectComposer.scene, XG.EffectComposer.camera, r, this.clear)
        }
    },
    XG.BloomPass.blurX = new XG.Vector2(.001953125, 0),
    XG.BloomPass.blurY = new XG.Vector2(0, .001953125),
    XG.DepthOfFieldPass = function (e, t) {
        e = void 0 !== e ? e : 1024,
            t = void 0 !== t ? t : 512;
        var r = {
            minFilter: XG.LinearMipMapLinearFilter,
            magFilter: XG.LinearFilter,
            format: XG.RGBAFormat
        }
            , a = {
                minFilter: XG.NearestFilter,
                magFilter: XG.NearestFilter,
                format: XG.RGBAFormat,
                type: XG.FloatType
            };
        this.renderTargetBlur = new XG.RenderTarget(e, t, r),
            this.renderTargetBlur.generateMipmaps = !0,
            this.renderTargetDistance1 = new XG.RenderTarget(2, 2, a),
            this.renderTargetDistance1.generateMipmaps = !1,
            this.renderTargetDistance2 = this.renderTargetDistance1.clone(),
            this.renderTargetDistanceRead = this.renderTargetDistance1,
            this.renderTargetDistanceWrite = this.renderTargetDistance2;
        var i = XG.CopyShader;
        this.copyUniforms = XG.UniformsUtils.clone(i.uniforms),
            this.materialCopy = new XG.ShaderMaterial({
                uniforms: this.copyUniforms,
                vertexShader: i.vertexShader,
                fragmentShader: i.fragmentShader,
                blending: XG.NoBlending,
                depthTest: !1,
                depthWrite: !1
            });
        var o = XG.DistanceShader;
        this.distanceUniforms = XG.UniformsUtils.clone(o.uniforms),
            this.materialDistance = new XG.ShaderMaterial({
                uniforms: this.distanceUniforms,
                vertexShader: o.vertexShader,
                fragmentShader: o.fragmentShader,
                blending: XG.NoBlending,
                depthTest: !1,
                depthWrite: !1
            });
        var n = XG.DepthOfFieldShader;
        this.dofUniforms = XG.UniformsUtils.clone(n.uniforms),
            this.materialDOF = new XG.ShaderMaterial({
                uniforms: this.dofUniforms,
                vertexShader: n.vertexShader,
                fragmentShader: n.fragmentShader,
                blending: XG.NoBlending,
                depthTest: !1,
                depthWrite: !1
            }),
            this.dofUniforms.tBlur.value = this.renderTargetBlur,
            this.dofUniforms.blurSize.value.set(e, t),
            this.depthInput = null,
            this.colorInput = null,
            this.cameraNear = null,
            this.cameraFar = null,
            this.autoFocus = null,
            this.autoFocusPoint = null,
            this.focusDistance = null,
            this.focusRampStart = null,
            this.focusRampEnd = null,
            this.maxBlur = null,
            this.defines = null,
            this.enabled = !0,
            this.needsSwap = !0,
            this.clear = !1
    }
    ,
    XG.DepthOfFieldPass.prototype = {
        resize: function () { },
        render: function (e, t, r) {
            var a = this.dofUniforms
                , i = this.copyUniforms
                , o = this.distanceUniforms
                , n = this.renderTargetDistanceRead;
            this.renderTargetDistanceRead = this.renderTargetDistanceWrite,
                this.renderTargetDistanceWrite = n,
                a.tDepth.value = this.depthInput,
                o.tDepth.value = this.depthInput,
                a.autoFocus.value = this.autoFocus,
                a.autoFocusPoint.value.copy(this.autoFocusPoint),
                a.focusDistance.value = this.focusDistance,
                a.focusRampStart.value = this.focusRampStart,
                a.focusRampEnd.value = this.focusRampEnd,
                a.maxBlur.value = this.maxBlur,
                a.cameraNearFar.value.set(this.cameraNear, this.cameraFar),
                o.cameraNearFar.value.set(this.cameraNear, this.cameraFar),
                o.samplePoint.value.copy(this.autoFocusPoint),
                i.tDiffuse.value = r,
                a.tDiffuse.value = r,
                a.tDistance.value = this.renderTargetDistanceRead,
                o.tDistance.value = this.renderTargetDistanceRead,
                this.materialDistance.defines = this.defines,
                this.materialDOF.defines = this.defines,
                XG.EffectComposer.quad.materials[0] = this.materialCopy,
                e.render(XG.EffectComposer.scene, XG.EffectComposer.camera, this.renderTargetBlur, !0),
                XG.EffectComposer.quad.materials[0] = this.materialDOF,
                this.renderToScreen ? e.render(XG.EffectComposer.scene, XG.EffectComposer.camera) : e.render(XG.EffectComposer.scene, XG.EffectComposer.camera, t, this.clear),
                XG.EffectComposer.quad.materials[0] = this.materialDistance,
                e.render(XG.EffectComposer.scene, XG.EffectComposer.camera, this.renderTargetDistanceWrite, !1)
        }
    },
    XG.FancyDepthOfFieldPass = function (e, t, r, a) {
        this.blurScale = void 0 !== r ? r : .75;
        var i, o, n, s = Math.floor(this.blurScale * e), l = Math.floor(this.blurScale * t), h = {
            minFilter: XG.NearestFilter,
            magFilter: XG.NearestFilter,
            stencilBuffer: !1,
            format: XG.RGBAFormat,
            type: XG.FloatType
        }, d = {
            minFilter: XG.NearestFilter,
            magFilter: XG.NearestFilter,
            stencilBuffer: !1,
            format: XG.RGBAFormat,
            type: XG.HalfFloatType
        }, u = {
            minFilter: XG.NearestFilter,
            magFilter: XG.LinearFilter,
            stencilBuffer: !1,
            format: XG.RGBAFormat,
            type: XG.FloatType
        }, c = {
            minFilter: XG.NearestFilter,
            magFilter: XG.NearestFilter,
            stencilBuffer: !1,
            format: XG.RGBAFormat,
            type: XG.FloatType
        }, f = {
            minFilter: XG.NearestFilter,
            magFilter: XG.LinearFilter,
            stencilBuffer: !1,
            format: XG.RGBAFormat,
            type: XG.HalfFloatType
        }, p = {
            minFilter: XG.NearestFilter,
            magFilter: XG.NearestFilter,
            stencilBuffer: !1,
            format: XG.RGBAFormat,
            type: XG.HalfFloatType
        }, m = {
            minFilter: XG.NearestFilter,
            magFilter: XG.LinearFilter,
            stencilBuffer: !1,
            format: XG.RGBAFormat,
            type: XG.UnsignedByteType
        };
        a.hasHalfFloatsLinear ? (i = f,
            n = d,
            o = f) : a.hasHalfFloatsNearest ? (i = p,
                n = d,
                o = p) : a.hasFloatsLinear ? (i = u,
                    n = h,
                    o = u) : a.hasFloatsNearest ? (i = c,
                        n = h,
                        o = c) : (i = m,
                            n = m,
                            o = m),
            this.renderTargetBlurAmount = new XG.RenderTarget(s, l, o),
            this.renderTargetBlurAmount.generateMipmaps = !1,
            this.renderTargetBlurPass1 = new XG.RenderTarget(s, l, i),
            this.renderTargetBlurPass1.generateMipmaps = !1,
            this.renderTargetBlurPass2 = new XG.RenderTarget(s, l, i),
            this.renderTargetBlurPass2.generateMipmaps = !1,
            this.renderTargetDistance1 = new XG.RenderTarget(2, 2, n),
            this.renderTargetDistance1.generateMipmaps = !1,
            this.renderTargetDistance2 = this.renderTargetDistance1.clone(),
            this.renderTargetDistanceRead = this.renderTargetDistance1,
            this.renderTargetDistanceWrite = this.renderTargetDistance2;
        var v = XG.DOFBlurAmountShader;
        this.blurAmountUniforms = XG.UniformsUtils.clone(v.uniforms),
            this.materialBlurAmount = new XG.ShaderMaterial({
                uniforms: this.blurAmountUniforms,
                vertexShader: v.vertexShader,
                fragmentShader: v.fragmentShader,
                blending: XG.NoBlending,
                depthTest: !1,
                depthWrite: !1
            });
        var g = XG.DistanceShader;
        this.distanceUniforms = XG.UniformsUtils.clone(g.uniforms),
            this.materialDistance = new XG.ShaderMaterial({
                uniforms: this.distanceUniforms,
                vertexShader: g.vertexShader,
                fragmentShader: g.fragmentShader,
                blending: XG.NoBlending,
                depthTest: !1,
                depthWrite: !1
            });
        var S = XG.DOFBlurPass1Shader;
        this.dofPass1Uniforms = XG.UniformsUtils.clone(S.uniforms),
            this.materialDOFPass1 = new XG.ShaderMaterial({
                uniforms: this.dofPass1Uniforms,
                vertexShader: S.vertexShader,
                fragmentShader: S.fragmentShader,
                blending: XG.NoBlending,
                depthTest: !1,
                depthWrite: !1
            });
        var x = XG.DOFBlurPass2Shader;
        this.dofPass2Uniforms = XG.UniformsUtils.clone(x.uniforms),
            this.materialDOFPass2 = new XG.ShaderMaterial({
                uniforms: this.dofPass2Uniforms,
                vertexShader: x.vertexShader,
                fragmentShader: x.fragmentShader,
                blending: XG.NoBlending,
                depthTest: !1,
                depthWrite: !1
            }),
            this.depthInput = null,
            this.colorInput = null,
            this.cameraNear = null,
            this.cameraFar = null,
            this.autoFocus = null,
            this.autoFocusPoint = null,
            this.focusDistance = null,
            this.focusRampStart = null,
            this.focusRampEnd = null,
            this.maxBlur = null,
            this.lensFstop = null,
            this.lensFocalLength = null,
            this.lensBlurScale = null,
            this.lensMaxCoc = null,
            this.lensApertureSides = null,
            this.defines = null,
            this.oldLensApertureSides = null,
            this.enabled = !0,
            this.needsSwap = !0,
            this.clear = !1
    }
    ,
    XG.FancyDepthOfFieldPass.prototype = {
        setLensApertureSides: function (e) {
            (void 0 === e || 3 > e) && (e = 3),
                this.dofPass1Uniforms.samplePoints1.value = XG.Math.generateConcentricCircleSamples(7, e),
                this.dofPass1Uniforms.samplePoints2.value = XG.Math.generateConcentricCircleSamples(3, e),
                this.dofPass2Uniforms.samplePoints.value = XG.Math.generateConcentricCircleSamples(3, e)
        },
        resize: function (e, t) {
            var r = Math.floor(this.blurScale * e)
                , a = Math.floor(this.blurScale * t);
            this.renderTargetBlurAmount.setSize(r, a),
                this.renderTargetBlurPass1.setSize(r, a),
                this.renderTargetBlurPass2.setSize(r, a)
        },
        render: function (e) {
            var t = this.dofPass1Uniforms
                , r = this.dofPass2Uniforms
                , a = this.blurAmountUniforms
                , i = (this.blurCompositeUniforms,
                    this.distanceUniforms)
                , o = this.renderTargetDistanceRead;
            if (this.renderTargetDistanceRead = this.renderTargetDistanceWrite,
                this.renderTargetDistanceWrite = o,
                this.lensApertureSides !== this.oldLensApertureSides) {
                var n = XG.Math.generateConcentricCircleSamples(7, this.lensApertureSides)
                    , s = XG.Math.generateConcentricCircleSamples(3, this.lensApertureSides);
                t.samplePoints1.value = n,
                    t.samplePoints2.value = s,
                    r.samplePoints.value = s,
                    this.oldLensApertureSides = this.lensApertureSides
            }
            a.tDepth.value = this.depthInput,
                i.tDepth.value = this.depthInput,
                t.tDiffuse.value = this.colorInput,
                t.resolution.value.set(this.colorInput.width, this.colorInput.height),
                a.tDiffuse.value = this.colorInput,
                a.resolution.value.set(this.colorInput.width, this.colorInput.height),
                a.cameraNearFar.value.set(this.cameraNear, this.cameraFar),
                a.autoFocus.value = this.autoFocus,
                a.autoFocusPoint.value.copy(this.autoFocusPoint),
                a.focusDistance.value = this.focusDistance,
                a.focusRampStart.value = this.focusRampStart,
                a.focusRampEnd.value = this.focusRampEnd,
                a.maxBlur.value = this.maxBlur,
                a.lensAperture.value = this.lensFocalLength / this.lensFstop,
                a.lensFocalLength.value = this.lensFocalLength,
                a.lensBlurScale.value = this.lensBlurScale,
                a.lensMaxCoc.value = this.lensMaxCoc,
                i.cameraNearFar.value.set(this.cameraNear, this.cameraFar),
                i.samplePoint.value.copy(this.autoFocusPoint),
                t.tBlurAmount.value = this.renderTargetBlurAmount,
                r.tBlurAmount.value = this.renderTargetBlurAmount,
                a.tDistance.value = this.renderTargetDistanceRead,
                i.tDistance.value = this.renderTargetDistanceRead,
                r.tDiffuse.value = this.renderTargetBlurPass1,
                r.resolution.value.set(this.colorInput.width, this.colorInput.height),
                this.materialBlurAmount.defines = this.defines,
                this.materialDistance.defines = this.defines,
                this.materialDOFPass1.defines = this.defines,
                this.materialDOFPass2.defines = this.defines,
                XG.EffectComposer.quad.materials[0] = this.materialBlurAmount,
                e.render(XG.EffectComposer.scene, XG.EffectComposer.camera, this.renderTargetBlurAmount, !0),
                XG.EffectComposer.quad.materials[0] = this.materialDOFPass1,
                e.render(XG.EffectComposer.scene, XG.EffectComposer.camera, this.renderTargetBlurPass1, !0),
                XG.EffectComposer.quad.materials[0] = this.materialDOFPass2,
                e.render(XG.EffectComposer.scene, XG.EffectComposer.camera, this.renderTargetBlurPass2, !0),
                XG.EffectComposer.quad.materials[0] = this.materialDistance,
                e.render(XG.EffectComposer.scene, XG.EffectComposer.camera, this.renderTargetDistanceWrite, !1)
        }
    }