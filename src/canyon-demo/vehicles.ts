// import { clamp } from "three/src/math/MathUtils";
import { FLOOR_SIZE } from "./physics";
import { DemoInterface } from "./interface";
import {XG} from "./lib/XG.mod";

var vehicleForce = 0.0;
var vehicleSteering = 0.0;
var vehicleBrake = 0.0;

var numVehicles = 3;
var gyro = new XG.Gyroscope();

export class Vehicles {
    // internals
    currentVehicle;
    static vehicleCounter = 0;
    vehicleConfigs = {};
    vehicleConfigsList = [];
    characterControls: any = {

        moveForward: false,
        moveBackward: false,
        moveLeft: false,
        moveRight: false
    
    };

    // external objects refs
    physics;
    camera;
    gui;

    constructor(physics, camera) {
        this.physics = physics;
        this.camera = camera;
    }

    setCurrentCar(index) {
        var vehicle = this.vehicleConfigsList[index];
        this.currentVehicle = vehicle;

        var modelScale = vehicle["scale"];
        var chassis = vehicle["parts"][0];

        gyro.add(this.camera);
        gyro.scale.set(1, 1, 1).multiplyScalar(1.0 / modelScale);
        chassis.add(gyro);
    }


    updateVehicle = (delta, characterControls, simulation) => {
        // update vehicle
        let currentVehicle = this.currentVehicle;

        if (this.currentVehicle) {

            var vehicleId = this.currentVehicle["vehicleId"];

            var maxForce = this.currentVehicle["maxForce"];
            var maxBrake = this.currentVehicle["maxBrake"];

            var currentSpeed = this.currentVehicle["vehiclePhysicsProperties"]["speed"];
            var maxSpeed = this.currentVehicle["maxSpeed"];

            //console.log( currentSpeed );

            var steerSpeed = 1.0;
            var steerSpeedDecay = 1.0;
            var maxWheelSteering = Math.PI * 0.2;

            if (characterControls.moveLeft) {

                vehicleSteering += delta * steerSpeed;

            } else if (characterControls.moveRight) {

                vehicleSteering += -delta * steerSpeed;

            } else {

                if (vehicleSteering > 0) {

                    vehicleSteering = XG.Math.clamp(vehicleSteering - delta * steerSpeedDecay, 0.0, maxWheelSteering);

                } else if (vehicleSteering < 0) {

                    vehicleSteering = XG.Math.clamp(vehicleSteering + delta * steerSpeedDecay, -maxWheelSteering, 0.0);

                }

            }

            vehicleSteering = XG.Math.clamp(vehicleSteering, -maxWheelSteering, maxWheelSteering);

            vehicleForce = 0.0;
            vehicleForce = (characterControls.moveForward && currentSpeed < maxSpeed) ? maxForce : vehicleForce;
            vehicleForce = (characterControls.moveBackward && currentSpeed > -maxSpeed * 0.5) ? -maxForce : vehicleForce;

            vehicleBrake = characterControls.brake ? maxBrake : 0.0;

            if (simulation) {
                simulation.applyEngineForce(vehicleForce, vehicleId);
                simulation.setSteering(vehicleSteering, vehicleId, 0);
                simulation.setSteering(vehicleSteering, vehicleId, 1);
                simulation.setBrake(vehicleBrake, vehicleId);
            }
        }
    }

    resetCar = (index) => {

        var vehicle = this.vehicleConfigsList[index];

        var chassis = vehicle["parts"][0];

        // reset flipping over

        chassis.quaternion.set(0, 0, 0, 1);

        // reset falling down

        if (chassis.position.x < -FLOOR_SIZE * 0.5 || chassis.position.x > FLOOR_SIZE * 0.5 ||
            chassis.position.z < -FLOOR_SIZE * 0.5 || chassis.position.z > FLOOR_SIZE * 0.5 ||
            chassis.position.y < -10) {

            chassis.position.set(20 * index, 1, 0);

        }
        this.physics.simulation.resetTransforms();
    }

    physicsGateCallback = () => {

        Vehicles.vehicleCounter += 1;

        if (Vehicles.vehicleCounter === numVehicles + 1) {

            for (var id in this.vehicleConfigs) {
                var vehicle = this.vehicleConfigs[id];
                this.vehicleConfigsList.push(vehicle);
            }

            var initVehicleLabel = "wrangler"; // wrangler camaro zil boxter
            const currVehicle = this.vehicleConfigs[initVehicleLabel];

            var chassis = currVehicle["parts"][0];
            var scale = currVehicle["scale"];

            gyro.add(this.camera);
            gyro.scale.multiplyScalar(1 / 4.5);
            chassis.add(gyro);
            this.physics.start(10, this.vehicleConfigs);

            DemoInterface.checkStatus();
        }
    }
}

export function addZilPhysics(vehiclesInstance) {

    const vehicleConfigs = vehiclesInstance.vehicleConfigs;
    const physicsGateCallback = vehiclesInstance.physicsGateCallback;
    const physics = vehiclesInstance.physics
    const scene = physics.scene;

    var zilCallback = function (vehicleData) {

        const { chassisMaterials, parts, scale, chassisShape, vehiclePhysicsProperties } = vehicleData;

        chassisMaterials[0].specular.setHSV(0, 0, 0.9);
        chassisMaterials[0].shininess = 100;

        for (var i = 0, il = parts.length; i < il; i++) {
            var part = parts[i];
            scene.add(part);

            physics.dynamicObjects.push(part);
        }

        vehicleConfigs["zil"] = {
            "parts": parts,
            "scale": scale,
            "chassisShape": chassisShape,
            "vehiclePhysicsProperties": vehiclePhysicsProperties,
            "maxForce": 3000.0,
            "maxBrake": 100.0,
            "maxSpeed": 100.0
        };

        physicsGateCallback();

    };

    var wheelRadius = 2.6;
    var suspensionRestLength = 1.0;

    var dx = 4.0;
    var dy = -0.55;
    var dzBack = 4.75;
    var dzBack2 = 10.5;
    var dzFront = 10.5;

    var rollInfluence = 0.4;

    var zilConfig = {

        "chassisUrl": "models/utf8/zil/zil_body.js",
        "wheelUrl": "models/utf8/zil/zil_wheel.js",

        "scale": 4.5,
        "position": [-20, 4, -5],
        "chassisOffset": [0.0, 0.7, 0.0],

        "wheels": [

            {
                "isFrontWheel": true,
                "mirrored": false,

                "wheelRadius": wheelRadius,
                "suspensionRestLength": suspensionRestLength,

                "connectionPoint": [-dx, -dy, dzFront],
                "wheelDirection": [0, -1, 0],
                "wheelAxle": [-1, 0, 0]
            },

            {
                "isFrontWheel": true,
                "mirrored": true,

                "wheelRadius": wheelRadius,
                "suspensionRestLength": suspensionRestLength,

                "connectionPoint": [dx, -dy, dzFront],
                "wheelDirection": [0, -1, 0],
                "wheelAxle": [-1, 0, 0]
            },

            {
                "isFrontWheel": false,
                "mirrored": false,

                "wheelRadius": wheelRadius,
                "suspensionRestLength": suspensionRestLength,

                "connectionPoint": [-dx, -dy, -dzBack],
                "wheelDirection": [0, -1, 0],
                "wheelAxle": [-1, 0, 0]
            },

            {
                "isFrontWheel": false,
                "mirrored": false,

                "wheelRadius": wheelRadius,
                "suspensionRestLength": suspensionRestLength,

                "connectionPoint": [-dx, -dy, -dzBack2],
                "wheelDirection": [0, -1, 0],
                "wheelAxle": [-1, 0, 0]
            },

            {
                "isFrontWheel": false,
                "mirrored": true,

                "wheelRadius": wheelRadius,
                "suspensionRestLength": suspensionRestLength,

                "connectionPoint": [dx, -dy, -dzBack],
                "wheelDirection": [0, -1, 0],
                "wheelAxle": [-1, 0, 0]
            },

            {
                "isFrontWheel": false,
                "mirrored": true,

                "wheelRadius": wheelRadius,
                "suspensionRestLength": suspensionRestLength,

                "connectionPoint": [dx, -dy, -dzBack2],
                "wheelDirection": [0, -1, 0],
                "wheelAxle": [-1, 0, 0]
            }
        ],

        "chassisShape": {
            "id": 2,
            "type": "compound",

            "children": [
                {
                    "type": "box",
                    "sx": 5,
                    "sy": 1.5,
                    "sz": 15.75,
                    "position": [0.0, 0.5, 0.0]
                },
                {
                    "type": "box",
                    "sx": 4.5,
                    "sy": 1.6,
                    "sz": 5.9,
                    "position": [0.0, 3.7, 8.75]
                },
                {
                    "type": "box",
                    "sx": 4.5,
                    "sy": 1.4,
                    "sz": 2.9,
                    "position": [0.0, 3.5 + 1.6 + 1.4, 5.75]
                }
            ]

        },

        "chassisPhysicsProperties": {
            "shapeId": 2,
            "mass": 2250.0,
            "linearSleepThreshold": 0.2,
            "angularSleepThreshold": 0.25
        },

        "vehiclePhysicsProperties": {
            "chassisId": 2,
            "maxSuspensionTravelCm": 1000.0,
            "maxSuspensionForce": 20000.0,
            "suspensionStiffness": 10.0,
            "rollInfluence": rollInfluence
        },

        "debugPhysicsShapes": false,

        "callback": zilCallback

    };

    physics.simulation.loadPhysicsVehicle(zilConfig)// return zilConfig;

}

export function addWranglerPhysics(vehiclesInstance) {

    const vehicleConfigs = vehiclesInstance.vehicleConfigs;
    const physicsGateCallback = vehiclesInstance.physicsGateCallback;
    const physics = vehiclesInstance.physics
    const scene = physics.scene;

    var wranglerCallback = function (vehicleData) {

        const { parts, scale, chassisShape, vehiclePhysicsProperties } = vehicleData;

        for (var i = 0, il = parts.length; i < il; i++) {

            var part = parts[i];
            scene.add(part);

            physics.dynamicObjects.push(part);

        }

        vehicleConfigs["wrangler"] = {

            "parts": parts,
            "scale": scale,
            "chassisShape": chassisShape,
            "vehiclePhysicsProperties": vehiclePhysicsProperties,
            "maxForce": 2250.0,
            "maxBrake": 80.0,
            "maxSpeed": 150.0

        };

        physicsGateCallback();

    };

    var dx = 3.0;
    var dy = 0.0;
    var dzBack = 5.0;
    var dzFront = 6.0;

    var suspensionRestLength = 0.5;

    var wranglerConfig = {

        "chassisUrl": "models/utf8/wrangler/wrangler_body.js",
        "wheelUrl": "models/utf8/wrangler/wrangler_wheel.js",

        "scale": 4.2,
        "position": [0.5, 4.0, 0.5],
        "chassisOffset": [0.0, 0.7, 0.0],

        "wheels": [

            {
                "isFrontWheel": true,
                "mirrored": false,

                "wheelRadius": 1.6,
                "suspensionRestLength": suspensionRestLength,

                "connectionPoint": [-dx, -dy, dzFront],
                "wheelDirection": [0, -1, 0],
                "wheelAxle": [-1, 0, 0]
            },

            {
                "isFrontWheel": true,
                "mirrored": true,

                "wheelRadius": 1.6,
                "suspensionRestLength": suspensionRestLength,

                "connectionPoint": [dx, -dy, dzFront],
                "wheelDirection": [0, -1, 0],
                "wheelAxle": [-1, 0, 0]
            },

            {
                "isFrontWheel": false,
                "mirrored": false,

                "wheelRadius": 1.6,
                "suspensionRestLength": suspensionRestLength,

                "connectionPoint": [-dx, -dy, -dzBack],
                "wheelDirection": [0, -1, 0],
                "wheelAxle": [-1, 0, 0]

            },

            {
                "mirrored": true,
                "isFrontWheel": false,

                "wheelRadius": 1.6,
                "suspensionRestLength": suspensionRestLength,

                "connectionPoint": [dx, -dy, -dzBack],
                "wheelDirection": [0, -1, 0],
                "wheelAxle": [-1, 0, 0]
            }

        ],

        "chassisShape": {

            "id": 3,
            "type": "compound",

            "children": [

                {
                    "type": "box",
                    "sx": 3.9,
                    "sy": 1.9,
                    "sz": 9.0,
                    "position": [0.0, 1.5, 0.0]

                },

                {
                    "type": "box",
                    "sx": 3.763,
                    "sy": 1.5,
                    "sz": 4.8,
                    "position": [0.0, 1.5 + 1.9 + 1.5, -2.8]

                }

            ]

        },

        "chassisPhysicsProperties": {

            "shapeId": 3,
            "mass": 1050.0,
            "linearSleepThreshold": 0.2,
            "angularSleepThreshold": 0.25

        },

        "vehiclePhysicsProperties": {

            "chassisId": 3,

            "maxSuspensionTravelCm": 750.0,
            "maxSuspensionForce": 6000.0,
            "suspensionStiffness": 10.0,
            "suspensionCompression": 0.83,
            "suspensionDamping": 0.88,
            "rollInfluence": 0.1

        },

        "debugPhysicsShapes": false,

        "callback": wranglerCallback

    };

    physics.simulation.loadPhysicsVehicle(wranglerConfig)// return wranglerConfig;
}

export function addBoxterPhysics(vehiclesInstance) {

    const vehicleConfigs = vehiclesInstance.vehicleConfigs;
    const physicsGateCallback = vehiclesInstance.physicsGateCallback;
    const physics = vehiclesInstance.physics
    const scene = physics.scene;

    var boxterCallback = function (vehicleData) {
        const { chassisMaterials, parts, scale, chassisShape, vehiclePhysicsProperties } = vehicleData;

        chassisMaterials[9].specular.setHSV(0, 0, 0.9);

        chassisMaterials[3].color.copy(chassisMaterials[9].color);
        chassisMaterials[3].specular.copy(chassisMaterials[9].specular);

        for (var i = 0, il = parts.length; i < il; i++) {

            var part = parts[i];
            scene.add(part);

            physics.dynamicObjects.push(part);

        }

        vehicleConfigs["boxter"] = {

            "parts": parts,
            "scale": scale,
            "chassisShape": chassisShape,
            "vehiclePhysicsProperties": vehiclePhysicsProperties,
            "maxForce": 2250.0,
            "maxBrake": 60.0,
            "maxSpeed": 200.0

        };

        physicsGateCallback();

    };

    var dx = 3.7;
    var dy = -0.5;
    var dzBack = 6.4;
    var dzFront = 5.7;
    var suspensionRestLength = 0.2;

    var boxterConfig = {

        "chassisUrl": "models/utf8/boxter/boxter_body.js",
        "wheelUrl": "models/utf8/boxter/boxter_wheel.js",
        "scale": 5.0,
        "position": [20.0, 4.0, 0.0],
        "chassisOffset": [0.0, 0.5, 0.0],

        "wheels": [

            {
                "isFrontWheel": true,
                "mirrored": false,

                "wheelRadius": 1.6,
                "suspensionRestLength": suspensionRestLength,

                "connectionPoint": [-dx, -dy, dzFront],
                "wheelDirection": [0, -1, 0],
                "wheelAxle": [-1, 0, 0]
            },

            {
                "isFrontWheel": true,
                "mirrored": true,

                "wheelRadius": 1.6,
                "suspensionRestLength": suspensionRestLength,

                "connectionPoint": [dx, -dy, dzFront],
                "wheelDirection": [0, -1, 0],
                "wheelAxle": [-1, 0, 0]
            },

            {
                "isFrontWheel": false,
                "mirrored": false,

                "wheelRadius": 1.6,
                "suspensionRestLength": suspensionRestLength,

                "connectionPoint": [-dx, -dy, -dzBack],
                "wheelDirection": [0, -1, 0],
                "wheelAxle": [-1, 0, 0]

            },

            {
                "mirrored": true,
                "isFrontWheel": false,

                "wheelRadius": 1.6,
                "suspensionRestLength": suspensionRestLength,

                "connectionPoint": [dx, -dy, -dzBack],
                "wheelDirection": [0, -1, 0],
                "wheelAxle": [-1, 0, 0]
            }

        ],

        "chassisShape": {

            "id": 1,
            "type": "compound",

            "children": [

                {
                    "type": "box",
                    "sx": 4.193,
                    "sy": 1.8,
                    "sz": 10.696,
                    "position": [0.0, 1.7, 0.0]

                },

                {
                    "type": "box",
                    "sx": 3.763,
                    "sy": 0.8,
                    "sz": 3.5,
                    "position": [0.0, 1.8 + 1.7 + 0.8, -0.1]

                }

            ]

        },

        "chassisPhysicsProperties": {

            "shapeId": 1,
            "mass": 750.0,
            "linearSleepThreshold": 0.2,
            "angularSleepThreshold": 0.25

        },

        "vehiclePhysicsProperties": {

            "chassisId": 1,

            "maxSuspensionTravelCm": 750.0,
            "maxSuspensionForce": 6000.0,
            "suspensionStiffness": 10.0,
            "suspensionCompression": 0.83,
            "suspensionDamping": 0.88,
            "rollInfluence": 0.18

        },

        "debugPhysicsShapes": false,

        "callback": boxterCallback

    };

    physics.simulation.loadPhysicsVehicle(boxterConfig)//return boxterConfig;

}



// export { vehicleConfigs };