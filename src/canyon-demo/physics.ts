import { DemoInterface } from "./interface";
import { addLevel } from "./terrainlevel";
import {XG} from "./lib/XG.mod";
import * as THREE from "three"
// import { Ammo } from 'three/examples/js/libs/ammo.wasm';
// import { AmmoPhysics } from 'three/examples/jsm/physics/AmmoPhysics';

// if (!Detector.webgl){ 
//     console.log("!Detector")
//     Detector.addGetWebGLMessage();
// }
var useTransferables = true;//Detector.supportsTransferables();
// console.log(useTransferables);
export const FLOOR_SIZE = 1600;
export const FLOOR_HEIGHT = 0.0;

export class Physics {
    objects = [];
    dynamicObjects = [];
    simulation;
    scene;
    gui;
    physics;

    constructor(scene, gui) {
        console.log("[Physics] start")
        this.scene = scene;
        this.gui = gui;
        this.simulation = new XG.PhysicsSimulation({ "useTransferables": useTransferables, "workerUrl": 'js/ammo/ammo.worker.level.js' });
    }

    async load() {
        // this.physics = await new AmmoPhysics();
    }

    start(nObjects, carConfigs) {
        console.log(useTransferables ? "Physics worker using transferables" : "Physics worker using cloning");

        var shapes = [];
        var constraints = [];
        var vehicles = [];

        // OBJECTS

        var mapCrateDiffuse = XG.ImageUtils.loadCRNTexture("textures/materials/crateDiffuse.crn", this.gui.checkStatus);
        var mapCrateBump = XG.ImageUtils.loadCRNTexture("textures/materials/crateBump.crn", this.gui.checkStatus);

        mapCrateDiffuse.anisotropy = 4;
        mapCrateBump.anisotropy = 4;

        var crateMaterial = new XG.PhongMaterial({ color: 0xaaaaaa, specular: 0x171717, shininess: 50, map: mapCrateDiffuse, bumpMap: mapCrateBump, bumpScale: 0.15 });
        crateMaterial.parallax = true;
        crateMaterial.parallaxScale = 0.05;

        var boxSize = 4.0;
        const boxGeo = new XG.BoxGeometry(boxSize, boxSize, boxSize);

        var boxShape = {
            "id": 0,
            "type": "box",

            "sx": boxSize * 0.5,
            "sy": boxSize * 0.5,
            "sz": boxSize * 0.5
        };

        shapes.push(boxShape);

        // add boxes

        for (var i = 0; i < nObjects; i++) {

            var mesh = new XG.Mesh(boxGeo, crateMaterial);
            mesh.position.set(0, -10000, 0);
            mesh.useQuaternion = true;
            this.scene.add(mesh);

            mesh.receiveShadow = true;
            mesh.castShadow = true;

            this.dynamicObjects.push(mesh);

            this.objects[i] = mesh;

            var physicsProperties: any = {

                "shapeId": boxShape.id,
                "mass": 20,
                "linearSleepThreshold": 0.2,
                "angularSleepThreshold": 0.25

            };

            mesh.properties.physics = physicsProperties;

        }

        this.resetPositions();

        // add vehicles

        Object.keys(carConfigs).map(carLabel => carConfigs[carLabel])
            .forEach(car => {
                var chassisShape = car["chassisShape"];
                shapes.push(chassisShape);

                var parts = car["parts"];
                var chassis = parts[0];

                var chassisId = this.objects.length;
                this.objects.push(chassis);

                var vehicle = car["vehiclePhysicsProperties"];
                vehicle["chassisId"] = chassisId;
                vehicle["speed"] = 0.0;

                car["vehicleId"] = vehicles.length;
                vehicles.push(vehicle);
            })

        // add level
        addLevel(shapes, this.objects);

        // set up callback
        this.simulation.callbackInitialized = function () {

            console.log("callbackInitialized");

            for (var carLabel in carConfigs) {
                var car = carConfigs[carLabel];
                var parts = car["parts"];

                for (var i = 0; i < parts.length; i++) {
                    var part = parts[i];
                    if (part instanceof XG.Mesh) part.visible = true;
                    else part.children[0].visible = true;
                }
            }
            DemoInterface.checkStatus();
        }

        // init simulation

        var physicsWorld = {

            "objects": this.objects,
            "shapes": shapes,
            "constraints": constraints,
            "vehicles": vehicles,
            "floorEnabled": false,
            "floorSize": FLOOR_SIZE,
            "floorHeight": FLOOR_HEIGHT

        };

        this.simulation.startPhysics(physicsWorld);
    }

    resetPositions(from = 0, to = undefined) {

        var nObjects = this.objects.length;

        // if (from === undefined) from = 0;
        if (to === undefined) to = nObjects;

        var side = Math.ceil(Math.pow(nObjects, 1 / 3));

        var gap = 0.5;
        var boxSize = 4.0;

        var i = from;

        for (var x = 0; x < side; x++) {

            for (var y = 0; y < side; y++) {

                for (var z = 0; z < side; z++) {

                    if (i === to) break;

                    var body = this.objects[i];

                    var position = body.position;
                    var rotation = body.quaternion;

                    var sx = (x - side / 2) * (boxSize + 0.2 + Math.random() * gap);
                    var sy = y * (boxSize + 1.0 + Math.random() * gap) + 5;
                    var sz = (z - side / 2) * (boxSize + 0.2 + Math.random() * gap) - side - 3 - 30;

                    position.set(sx, sy, sz);
                    rotation.set(0, 0, 0, 1);

                    i += 1;

                }

            }

        }

    }
}