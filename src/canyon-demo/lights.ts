import * as THREE from "three"
import TWEEN from '@tweenjs/tween.js'
import { BRIGHTNESS } from "./CanyonDemo";
import { DemoInterface } from "./interface";
import { XG } from "./lib/XG.mod";



// lighting configs
export const LightingPresets = [

    { position: [-30.0, 10.0, 30.0], color: [0.05, 0.3, 1], colorHSL: [0.000003576278693963373, 100, 84.9], sunIntensity: 2.0, ambientIntensity: 0.6, skyBrightness: 0.4 },
    { position: [-15.0, 15.0, 30.0], color: [0.05, 0.2, 1], sunIntensity: 2.0, ambientIntensity: 0.95, skyBrightness: 0.95 },
    { position: [-9.0, 50.0, 30.0], color: [0.05, 0.05, 1], sunIntensity: 2.0, ambientIntensity: 1.25, skyBrightness: 1.25 }

];

var ambientLight, lightProbesManager, probe;

export class LightSystem {
    lightingIndex = 0;
    dayLight;
    skyUniforms;
    skyBrightness;
    ambientLight;
    // probe;
    // static lightProbesManager;

    constructor() {
        console.log("[Lights] Turn on");
    };

    initAmbientLight() {
        // ambient Light
        var cubemapMip = XG.ImageUtils.loadCompressedTextureCube('textures/environments/MipCube.dds');

        this.ambientLight = new XG.ImageLight(probe.specularCube, probe.diffuseCube, 1.0);

        this.ambientLight.textureMip = cubemapMip;
        this.ambientLight.position = probe.position;
        this.ambientLight.local = false;
    }

    initDayLight(fallbackMode) {
        const lightConfig = LightingPresets[0];
        const { position, color } = lightConfig;
        const dayLight = fallbackMode ? new XG.SpotLight(0xffffff) : new XG.DayLightCube(0xffffff, 1.25);
        dayLight.position.set(0, 400, 0);

        dayLight.intensity = lightConfig.sunIntensity;
        dayLight.ambientIntensity = lightConfig.ambientIntensity;

        dayLight.position.set(position[0], position[1], position[2]).multiplyScalar(10);
        dayLight.castShadow = true;

        XG.patched ? XG.ColorConverter.setHSV(dayLight.color, color[0], color[1], color[2]) :
            dayLight.color.setHSV(color[0], color[1], color[2]);

        this.dayLight = dayLight;
    }

    setupDayLight = () => {
        console.log("daylight full config");
        const dayLight = this.dayLight;
        var dist = 50;

        if (!dayLight.color.setHSV) {
            console.log("using daylight fallback");
            // TODO: convert from HSV to HSL
            // dayLight.color.setHSL(color[0], color[1], color[2]);

            dayLight.shadow.mapSize.width = 1024;
            dayLight.shadow.mapSize.width = 1024;

            dayLight.shadow.camera.left = -dist;
            dayLight.shadow.camera.right = dist;
            dayLight.shadow.camera.top = dist;
            dayLight.shadow.camera.bottom = -dist;
            dayLight.shadow.camera.near = 1;
            dayLight.shadow.camera.far = 8000;
            // light.shadowDarkness = 1; // .shadowDarkness has been removed.
        } else {
            dayLight.shadowDarkness = 1;
            dayLight.shadowMapWidth = 1024;
            dayLight.shadowMapHeight = 1024;

            dayLight.shadowCameraLeft = -dist;
            dayLight.shadowCameraRight = dist;
            dayLight.shadowCameraTop = dist;
            dayLight.shadowCameraBottom = -dist;

            dayLight.shadowCameraNear = 1;
            dayLight.shadowCameraFar = 8000;
        }

        dayLight.shadowCascade = true;
        dayLight.shadowCascadeCount = 5;
        dayLight.shadowCascadeNearZ = [0.000, 0.975, 0.995, 0.998, 0.9995];
        dayLight.shadowCascadeFarZ = [0.975, 0.995, 0.998, 0.9995, 1.0];
        dayLight.shadowCascadeOffset = new XG.Vector3(0, 1000, 100);

        var cubemapSpecular = XG.ImageUtils.loadCompressedTextureCube('textures/environments/TeideSpecularCube.dds', DemoInterface.checkStatus);
        var cubemapDiffuse = XG.ImageUtils.loadCompressedTextureCube('textures/environments/TeideDiffuseCube.dds', DemoInterface.checkStatus);

        dayLight.textureSpecular = cubemapSpecular;
        dayLight.textureDiffuse = cubemapDiffuse;
        dayLight.textureMip = cubemapSpecular;
    }

    initSky() {
        const sky = setupSky(this.dayLight.ambientIntensity);
        var lightConfig = LightingPresets[this.lightingIndex];
        sky.uniforms.skyBrightness.value = lightConfig.skyBrightness;
        this.skyUniforms = sky.uniforms;
        return sky.mesh;
    }

    initLightProbes(lightProbeMgr) {
        lightProbesManager = lightProbeMgr;
        lightProbesManager.defaultSpecularSize = 128;
        lightProbesManager.defaultDiffuseSize = 16;

        probe = lightProbesManager.createProbe();
        probe.position.set(0, 2, -10);
    }

    static lightProbesUpdate() {
        // ambientLight.visible = false;
        // lightProbesManager.refreshProbes();
        // ambientLight.visible = true;
    }

    toggleLighting() {

        this.lightingIndex = (this.lightingIndex + 1) % LightingPresets.length;

        var lighting = LightingPresets[this.lightingIndex];
        var position = lighting.position;
        var color = lighting.color;

        var oldX = this.dayLight.position.x;
        var oldY = this.dayLight.position.y;
        var oldZ = this.dayLight.position.z;

        var newX = position[0] * 10;
        var newY = position[1] * 10;
        var newZ = position[2] * 10;

        let oldHSV;
        oldHSV = XG.patched ? XG.ColorConverter.getHSV(this.dayLight.color, oldHSV): this.dayLight.color.getHSV() ;

        var oldH = oldHSV.h;
        var oldS = oldHSV.s;
        var oldV = oldHSV.v;

        var newH = color[0];
        var newS = color[1];
        var newV = color[2];

        var tweenFrom = {
            x: oldX, y: oldY, z: oldZ,
            h: oldH, s: oldS, v: oldV,
            intensity: this.dayLight.intensity,
            ambientIntensity: this.dayLight.ambientIntensity,
            skyBrightness: this.skyUniforms?.skyBrightness?.value
        };
        var tweenTo = {
            x: newX, y: newY, z: newZ,
            h: newH, s: newS, v: newV,
            intensity: lighting.sunIntensity,
            ambientIntensity: lighting.ambientIntensity,
            skyBrightness: lighting.skyBrightness
        };
        var duration = 1500;
        var dayLight = this.dayLight;
        var skyUniforms = this.skyUniforms;

        const callbackComplete = function () {

            ambientLight.visible = false;
            lightProbesManager.refreshProbes();
            ambientLight.visible = true;

        };

        const skyBrightness = this.skyBrightness;

        const tween = new TWEEN.Tween(tweenFrom) // Create a new tween that modifies 'coords'.
            .to(tweenTo, duration) // Move to (300, 200) in 1 second.
            .easing(TWEEN.Easing.Sinusoidal.InOut) // Use an easing function to make the animation smooth.
            .onUpdate(() => {
                // Called after tween.js updates 'coords'.
                dayLight.position.set(tweenFrom.x, tweenFrom.y, tweenFrom.z);
                dayLight.color.setHSV ? dayLight.color.setHSV(tweenFrom.h, tweenFrom.s, tweenFrom.v) :
                    XG.ColorConverter.setHSV(dayLight.color, tweenFrom.h, tweenFrom.s, tweenFrom.v);

                //dayLight.intensity = this.intensity;
                //dayLight.ambientIntensity = this.ambientIntensity;

                if (skyUniforms) skyUniforms.skyBrightness.value = skyBrightness;
            })
            .start() // Start the tween immediately.

    }
}

function setupSky(skyBrightness) {

    var compressedSkybox = true;

    var path = 'textures/environments/teide/';
    var format = compressedSkybox ? '.crn' : '.jpg';
    var urls = [
        path + 'posx' + format, path + 'negx' + format,
        path + 'posy' + format, path + 'negy' + format,
        path + 'posz' + format, path + 'negz' + format
    ];

    var cubemapSpecularHigh = compressedSkybox ? XG.ImageUtils.loadCRNTextureCube(urls, DemoInterface.checkStatus) : XG.ImageUtils.loadTextureCube(urls, DemoInterface.checkStatus);
    let loader = new THREE.CubeTextureLoader()
    var uniforms = {

        "tCube": { type: "t", value: null },
        "brightness": { type: "f", value: BRIGHTNESS },
        "skyBrightness": { type: "f", value: skyBrightness }

    };

    var vertexShader = [

        "varying vec3 vWorldPosition;",

        "void main() {",

        "vec4 worldPosition = modelMatrix * vec4( position, 1.0 );",
        "vWorldPosition = worldPosition.xyz;",

        "vec4 mvPosition = modelViewMatrix * vec4( position, 1.0 );",
        "gl_Position = projectionMatrix * mvPosition;",

        "}"

    ].join("\n");

    var fragmentShader = [

        "uniform samplerCube tCube;",
        "uniform float skyBrightness;",

        "varying vec3 vWorldPosition;",

        XG.ShaderChunk["tonemappingFragmentPars"],

        "void main() {",

        "gl_FragColor = skyBrightness * textureCube( tCube, vec3( vWorldPosition.x, vWorldPosition.y, vWorldPosition.z ) );",
        "gl_FragColor.xyz *= gl_FragColor.xyz;",
        "gl_FragColor.a = 1.0;",

        "}"

    ].join("\n");

    uniforms["tCube"].value = cubemapSpecularHigh;

    var skyMaterial = new XG.ShaderMaterial({

        vertexShader: vertexShader,
        fragmentShader: fragmentShader,
        uniforms: uniforms,
        side: THREE.BackSide

    });

    var skyGeo = new XG.SphereGeometry(8000, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.5);
    //var skyGeo = new XG.SphereGeometry( 4000, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.5 );
    var skyMesh = new XG.Mesh(skyGeo, skyMaterial);
    const sky = { mesh: skyMesh, uniforms }
    //sky.mesh.position.y = -200;
    sky.mesh.renderDepth = 1;
    // scene.add(sky.mesh);

    return sky
}
