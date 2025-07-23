import { XG } from "./lib/XG.mod";
import TWEEN from '@tweenjs/tween.js'

// camera configs

const camPresets = [
    { fov: 40, dofFocusWidth: 100, dofFocusRampWidth: 100 },
    { fov: 50, dofFocusWidth: 200, dofFocusRampWidth: 200 },
    { fov: 80, dofFocusWidth: 800, dofFocusRampWidth: 800 },
    { fov: 20, dofFocusWidth: 10, dofFocusRampWidth: 100 }
];

function degToRad(angle: any) {
    return angle * Math.PI / 180;
}

var targetX = 0.0, targetY = 0.0;
var angle = 0.0;
var height = 0.0;

export class ControlsManager {
    controls;
    camera;
    renderer;
    camIndex = 0;
    mouseX = 0;
    mouseY = 0;
    target = new XG.Vector3(0, 1, 0);
    mode: any = 0;

    constructor(camera, renderer) {
        this.camera = camera;
        this.renderer = renderer;
    }

    init() {
        this.controls = new (window as any).THREE.FlyControls(this.camera, this.renderer.domElement);

        this.controls.domElement = this.renderer.domElement;
        this.controls.rollSpeed = Math.PI / 12;
        this.controls.autoForward = false;
        this.controls.dragToLook = false;
        this.controls.movementSpeed = 250;
        // this.camera.position.set(100, 100, 100);
        // this.camera.lookAt(this.target);
    }

    switchMode() {
        this.mode = !this.mode;
    }

    toggleCamera() {

        this.camIndex = (this.camIndex + 1) % camPresets.length;

        var cameraSettings = camPresets[this.camIndex];
        var fov = cameraSettings.fov;
        var dofFocusWidth = cameraSettings.dofFocusWidth;
        var dofFocusRampWidth = cameraSettings.dofFocusRampWidth;

        var tweenFrom = { "fov": this.camera.fov, "dofFocusWidth": this.renderer.dofFocusWidth, "dofFocusRampWidth": this.renderer.dofFocusRampWidth };
        var tweenTo = { "fov": fov, "dofFocusWidth": dofFocusWidth, "dofFocusRampWidth": dofFocusRampWidth };
        var duration = 1000;

        const cam = this.camera;
        var tween = new TWEEN.Tween(tweenFrom).to(tweenTo, duration).easing(TWEEN.Easing.Sinusoidal.InOut)
            .onUpdate(() => {
                cam.fov = tweenFrom.fov;
                cam.updateProjectionMatrix();

                this.renderer.dofFocusWidth = tweenFrom.dofFocusWidth;
                this.renderer.dofFocusRampWidth = tweenFrom.dofFocusRampWidth;

                if (!XG.patched) {
                    var fovRad = degToRad(cam.fov);
                    this.renderer.dofLensFocalLength = XG.Math.fovToFocalLength(fovRad, 24);
                }
            }).start();
    }

    update(delta) {
        // update camera
        if (XG.patched && this.mode) {
            this.controls.update(delta)
        } else {
            targetX = this.mouseX * .002;
            targetY = this.mouseY * .002;

            angle += 0.05 * (targetX - angle);
            height += 0.05 * (targetY - height);

            var cameraDistance = 200;

            var x = -Math.sin(angle * 2) * cameraDistance;
            var z = Math.cos(angle * 2) * cameraDistance;
            var y = 50 * height + 50;

            this.camera.position.set(x, y, z);
            this.camera.lookAt(this.target);
        }
    }
}