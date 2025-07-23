import React from "react";
// import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three"
import TWEEN from '@tweenjs/tween.js'
// import { degToRad } from "three/src/math/MathUtils";
import { XG, patchLibXG, loadExtLibs } from "./lib/XG.mod";   // XG main ref
import "./lib/xg.split.all";  // XG chunks population
import { addBoxterPhysics, addWranglerPhysics, addZilPhysics, Vehicles } from "./vehicles";
import { addLevel, addTerrain } from "./terrainlevel";
import { DemoInterface } from "./interface";
import { LightSystem } from "./lights";
import { Physics } from "./physics";
import { ControlsManager } from "./controls";

// import { SCREEN_RES } from "../three-core-modules/apps/ThreeApp";
// import { sand } from "../three-resources/catalogs/Textures";
// import { WebGLDeferredRenderer, WebGLDeferredRendererParameters } from "three/examples/jsm/renderers/WebGLDeferredRenderer";

export const BRIGHTNESS = 1.25;

var CONFIG = {
    "thirdperson": {
        "fov": 40,
        "margin": 20,
        "scale": 1
    }
};

var controlsType = "thirdperson";
var config = CONFIG[controlsType];

var SCALE = config["scale"];
var MARGIN = config["margin"];

var FOV = config["fov"];

var WIDTH = window.innerWidth;
var HEIGHT = window.innerHeight - 2 * MARGIN;

// controls

// var controls, controlsRoot;

var windowHalfX = window.innerWidth / 2;
var windowHalfY = window.innerHeight / 2;

/**
 * lib: XG
 * renderer: XG.Deferred
 * daylight: XG.Spotlight or XG.CubeLight
 * 
 * options: 
 * - lightMod: use spotLight instead of CubeLight for daylight
 * - noEffects: dof, fog, lightprobes disabled (default: all enabled)
 * - minCfg: minimal config
 */
export const CanyonRefactored = (props) => {
    const options = {
        noeffects: undefined,
        lightmod: undefined,
        mincfg: undefined
    }
    const mergedProps = { ...options, ...props }
    return (<>
        {/* <ShowOptions options={mergedProps } /> */}
        <Canyon {...props} />
    </>)
}
/**
 * lib: THREE
 * renderer: THREE.WebGLRenderer
 * daylight: THREE.Spotlight
 */
export const CanyonPatched = (props) => {
    return (<>
        <Canyon patchlib {...props} />
    </>)
}

class Canyon extends React.Component<any> {
    guiRef: any = React.createRef();
    renderer;
    scene;
    camera;
    physics;
    vehicles;
    ambientLight;
    lightSystem;
    controlsMgr;

    constructor(props: any) {
        super(props);
        console.log("Loading Canyon Demo");
        console.log(props);
    }

    async componentDidMount() {
        // toggle patch by comment/uncomment below line
        if ((this.props as any).patchlib) {
            await loadExtLibs()
            await patchLibXG();
        }
        this.init();
        this.animate.bind(this);
        // begin
        this.animate();
    }

    init() {
        console.log("[CanyonDemo] init");
        const { patchlib, lightmod, noeffects, mincfg, debug } = (this.props as any)
        const gui: DemoInterface = this.guiRef.current
        this.renderer = initRenderer(gui.containerRef.current, noeffects);
        this.camera = new XG.PerspectiveCamera(FOV, WIDTH / HEIGHT, 1, 12000);
        this.camera.position.y = 15;
        // var fovRad = degToRad(this.camera.fov);
        // this.renderer.dofLensFocalLength = XG.Math.fovToFocalLength(fovRad, 24);

        // Scene
        this.scene = new XG.Scene();
        this.scene.add(this.camera);
        // physics
        this.physics = new Physics(this.scene, gui)
        const lightTypeMod = (lightmod || patchlib);
        this.initLights(lightTypeMod, mincfg, !noeffects)

        // vehicles
        this.vehicles = new Vehicles(this.physics, this.camera);
        // disable cars if using patched version
        if (!patchlib) {
            addZilPhysics(this.vehicles);
            addWranglerPhysics(this.vehicles);
            addBoxterPhysics(this.vehicles);
        }

        // add objects
        addTerrain(this.scene, this.vehicles.physicsGateCallback);

        if (debug) this.debug();

        // events and controls
        this.controlsMgr = new ControlsManager(this.camera, this.renderer);
        if (patchlib) this.controlsMgr.init();
        document.addEventListener('mousemove', this.onDocumentMouseMove, false);
        window.addEventListener('resize', this.onWindowResize, false);
        document.addEventListener('keydown', this.onKeyDown, false);
        document.addEventListener('keyup', this.onKeyUp, false);
    }

    initLights(lightMod = false, minimalConfig = false, allLights = true) {
        this.lightSystem = new LightSystem();
        this.lightSystem.initDayLight(lightMod);
        // const dayLight = setupDayLight(lightConfig, lightMod, minimalConfig);
        this.scene.add(this.lightSystem.dayLight);
        if (!minimalConfig) {
            this.lightSystem.setupDayLight();
        }
        if (allLights) {
            if (!XG.patched) {
                console.log("all lights: ambient + probes + sky");
                const lightPrbMgr = new XG.LightProbesManager(this.renderer, this.scene, this.physics.dynamicObjects);
                this.lightSystem.initLightProbes(lightPrbMgr);
                this.lightSystem.initAmbientLight();
                this.scene.add(this.lightSystem.ambientLight);
                this.scene.add(this.lightSystem.initSky());
            } else {
                console.log("light probes and sky unimplemented");
            }
        } else console.log("using basic lights")

        this.renderer.shadowMapCascade = true;
    }

    debug = () => {
        let geometry = new THREE.BoxGeometry(10, 0.15, 10);
        let material = new THREE.MeshPhongMaterial({
            color: 0xa0adaf,
            shininess: 150,
            specular: 0x111111
        });

        const ground = new THREE.Mesh(geometry, material);
        ground.scale.multiplyScalar(3);
        ground.castShadow = false;
        ground.receiveShadow = true;
        this.scene.add(ground);
    }

    toggleDOF() {
        this.renderer.setDOF(!this.renderer.dofEnabled);
    }

    onKeyDown = (event) => {

        switch (event.keyCode) {

            case 9: /*tab*/ this.controlsMgr.switchMode(); break;
            case 38: /*up*/
            case 87: /*W*/ 	this.vehicles.characterControls.moveForward = true; break;

            case 40: /*down*/
            case 83: /*S*/ 	 this.vehicles.characterControls.moveBackward = true; break;

            case 37: /*left*/
            case 65: /*A*/   this.vehicles.characterControls.moveLeft = true; break;

            case 39: /*right*/
            case 68: /*D*/    this.vehicles.characterControls.moveRight = true; break;

            case 32: /*space*/ this.vehicles.characterControls.brake = true; break;

            case 49: /*1*/	this.vehicles.setCurrentCar(0); break;
            case 50: /*2*/	this.vehicles.setCurrentCar(1); break;
            case 51: /*3*/	this.vehicles.setCurrentCar(2); break;
            case 52: /*4*/	this.vehicles.setCurrentCar(3); break;

            case 66: /*B*/	this.vehicles.resetCar(0); break;
            case 78: /*N*/	this.vehicles.resetCar(1); break;
            case 77: /*M*/	this.vehicles.resetCar(2); break;

            case 76: /*L*/	this.lightSystem.toggleLighting(); break;
            case 80: /*P*/	this.toggleDOF(); break;
            case 79: /*O*/	this.controlsMgr.toggleCamera(); break;
        }

    };

    onKeyUp(event) {

        switch (event.keyCode) {

            case 38: /*up*/
            case 87: /*W*/ this.vehicles.characterControls.moveForward = false; break;

            case 40: /*down*/
            case 83: /*S*/ 	 this.vehicles.characterControls.moveBackward = false; break;

            case 37: /*left*/
            case 65: /*A*/ 	 this.vehicles.characterControls.moveLeft = false; break;

            case 39: /*right*/
            case 68: /*D*/ 	  this.vehicles.characterControls.moveRight = false; break;

            case 32: /*space*/ this.vehicles.characterControls.brake = false; break;

        }

    };

    onDocumentMouseMove = (event) => {
        this.controlsMgr.mouseX = (event.clientX - windowHalfX) * 1;
        this.controlsMgr.mouseY = (event.clientY - windowHalfY) * 1;
    }

    onWindowResize = (event) => {
        windowHalfX = window.innerWidth / 2;
        windowHalfY = window.innerHeight / 2;

        WIDTH = window.innerWidth;
        HEIGHT = window.innerHeight - 2 * MARGIN;

        this.renderer.setSize(WIDTH, HEIGHT);

        this.camera.fov = FOV;
        this.camera.aspect = WIDTH / HEIGHT;
        this.camera.updateProjectionMatrix();
    }

    animate = () => {

        requestAnimationFrame(this.animate);

        this.render3d();

        // DemoInterface.stats.update();
        DemoInterface.refreshPhysicsFPS(this.physics.simulation.currentFPS);
    }

    render3d() {

        var time = Date.now();
        var delta = DemoInterface.clock.getDelta();

        TWEEN.update();

        if (DemoInterface.loaded) {
            LightSystem.lightProbesUpdate();
        }

        this.controlsMgr.update(delta);

        this.vehicles.updateVehicle(delta, this.vehicles.characterControls, this.physics.simulation);

        // render
        this.renderer.render(this.scene, this.camera);

    }

    render() {
        return (<>
            <DemoInterface ref={this.guiRef} />
            {/* <Canvas
                // orthographic
                style={SCREEN_RES.SD_480p}
            // gl={renderer}
            // camera={camera}
            >
                <ThreePortal />
            </Canvas> */}
        </>)
    }
}

const initRenderer = (container, disableEffects = false, forceDeferred = false) => {
    let renderer;

    const params = {
        width: WIDTH, height: HEIGHT, antialias: true
    };
    const extraParams = {
        scale: SCALE,
        // tonemapping: XG.FilmicOperator, 
        // brightness: BRIGHTNESS,
        useMultipleRenderTargets: true
    };

    renderer = (XG.patched && !forceDeferred) ? new THREE.WebGLRenderer(params) : new XG.DeferredRenderer({ ...params, ...extraParams });
    // renderer = webGlRenderer;
    renderer.setSize(window.innerWidth, window.innerHeight);
    if (container) container.appendChild(renderer.domElement);

    renderer.domElement.style.position = "absolute";
    renderer.domElement.style.top = MARGIN + "px";
    renderer.domElement.style.left = "0px";

    renderer.ssaoEnabled = true;

    if (!XG.patched) {
        // SHADOWS
        renderer.shadowMapEnabled = true
        // renderer.shadowMapUseDepthTextures = true;
        // renderer.shadowMapSlopeDepthBias = true;
        // renderer.shadowMapSlopeScale = 2;
        // renderer.shadowMapSlopeBias = 0;
        // renderer.shadowMapCullFace = THREE.CullFaceNone;//.shadowMapCullFace has been removed. Set Material.shadowSide instead.
    } else {
        renderer.shadowMap.enabled = true
        renderer.shadowMap.type = THREE.PCFShadowMap;
        // renderer.shadowMapCullFace = THREE.CullFaceNone;//.shadowMapCullFace has been removed. Set Material.shadowSide instead.
    }

    if (!disableEffects) {
        if (!XG.patched) {
            console.log("enabled effects: DOF + FOG")
            // FOG
            renderer.fogEnabled = true;
            renderer.fogColor.setHSV(0.56, 0.75, 1);
            renderer.fogStrength = 0.15;
            renderer.fogStart = 1500.0;

            // DEPTH OF FIELD
            renderer.dofEnabled = true;
            renderer.dofAutofocus = true;
            renderer.dofFocusMaxBlur = 0.1;
            renderer.dofFocusWidth = 100.0;
            renderer.dofFocusRampWidth = 100.0;
            renderer.dofFancy = true;
        } else {
            // TODO
            console.log("fog and dof not implemented");
        }
    } else {
        console.log("disabled fog and dof")
    }

    return renderer;
}

// const ThreePortal = () => {
//     const { gl } = useThree();

//     useEffect(() => {
//         // renderer = initRenderer(null);
//         // console.log(renderer);
//         // var fovRad = XG.Math.degToRad(camera.fov);
//         // renderer.dofLensFocalLength = XG.Math.fovToFocalLength(fovRad, 24);
//         // init();
//         console.log(gl);
//     }, [])

//     useFrame(() => {
//         // requestAnimationFrame(animate);
//         // render();
//         // stats.update();
//         // showPhysicsFPS();
//     })
//     return (<></>)
// }