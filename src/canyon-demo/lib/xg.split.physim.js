/* eslint-disable */
import { XG } from "./XG.mod";
console.log("XG.split.physim");
export { };

const loadPhysicsVehicle = (vehicleCfg) => {
    var mesh, chassisGeoms, chassisGeoms, chassisMats, wheelGeoms, wheelMats, objs = [], S = 0;
    const vehiclePos = vehicleCfg.position;
    const vehicleOffset = vehicleCfg.chassisOffset;
    const func = () => {
        if (S += 1,
            2 === S) {
            var parts = [mesh];
            parts = parts.concat(objs);
            vehicleCfg.vehiclePhysicsProperties.wheels = vehicleCfg.wheels.map((wheel, idx) => ({
                mesh: objs[idx],
                isFrontWheel: wheel.isFrontWheel,
                wheelRadius: wheel.wheelRadius,
                suspensionRestLength: wheel.suspensionRestLength,
                connectionPoint: wheel.connectionPoint,
                wheelDirection: wheel.wheelDirection,
                wheelAxle: wheel.wheelAxle,
                tuning: wheel.tuning
            }))
            mesh.properties.physics = vehicleCfg.chassisPhysicsProperties;
            var v = {
                chassisGeometries: chassisGeoms,
                wheelGeometries: chassisGeoms,
                chassisMaterials: chassisMats,
                wheelMaterials: wheelMats,
                parts: parts,
                chassisShape: vehicleCfg.chassisShape,
                vehiclePhysicsProperties: vehicleCfg.vehiclePhysicsProperties,
                scale: vehicleCfg.scale
            };
            vehicleCfg.callback(v)
        }
    };
    const chassisCallback = function (e, a) {
        if (chassisGeoms = e, chassisMats = a, XG.GeometryUtils.center(e), vehicleOffset) {
            var o = new XG.Matrix4, n = new XG.Vector3(vehicleOffset[0], vehicleOffset[1], vehicleOffset[2]);
            o.makeTranslation(n);
            for (var s = 0; s < e.length; s++) {
                var c = e[s];
                c.applyMatrix(o);
            }
        }
        const colors = [16711680, 16755200, 16711935, 65280, 16776960];
        mesh = new XG.Mesh(e, a),
            mesh.scale.multiplyScalar(vehicleCfg.scale),
            mesh.position.set(vehiclePos[0], vehiclePos[1], vehiclePos[2]),
            mesh.useQuaternion = true,
            mesh.castShadow = true,
            mesh.receiveShadow = true,
            mesh.visible = false;
        if (e.debugPhysicsShapes)
            for (var p = new XG.Vector3(1, 1, 1).multiplyScalar(1 / vehicleCfg.scale),
                m = new XG.Vector3, g = new XG.Matrix4,
                S = new XG.Matrix4, s = 0;
                s < e.chassisShape.children.length; s++) {
                var M = new XG.EmissiveMaterial({
                    color: colors[s % colors.length],
                    transparent: !0,
                    opacity: .8
                })
                    , y = e.chassisShape.children[s]
                    , w = y.position;
                m.set(w[0], w[1], w[2]),
                    S.makeScale(p),
                    g.makeTranslation(m);
                var D = new XG.BoxGeometry(2 * y.sx, 2 * y.sy, 2 * y.sz);
                D.applyMatrix(g),
                    D.applyMatrix(S),
                    D.computeBoundingSphere(),
                    e.push(D),
                    a.push(M)
            }
        func();
    };

    const wheelCallback = function (e, t) {
        wheelGeoms = e, wheelMats = t;
        XG.GeometryUtils.center(e);
        vehicleCfg.wheels.forEach(wheel => {
            let s = new XG.Mesh(e, t);
            s.castShadow = !0,
                s.receiveShadow = !0,
                s.visible = !1;
            var d;
            wheel.mirrored ? (s.rotation.y = Math.PI,
                d = new XG.Node,
                d.add(s)) : d = s,
                d.useQuaternion = !0,
                d.scale.multiplyScalar(vehicleCfg.scale),
                d.position.set(vehiclePos[0], vehiclePos[1], vehiclePos[2]),
                objs.push(d)
        });
        func();
    };

    const loader = new XG.UTF8Loader;
    loader.load(vehicleCfg.chassisUrl, chassisCallback);
    loader.load(vehicleCfg.wheelUrl, wheelCallback)
}

XG.PhysicsSimulation = function (e) {
    var t = this
        , r = void 0 !== e.useTransferables ? e.useTransferables : !1
        , a = void 0 !== e.workerUrl ? e.workerUrl : "js/ammo/ammo.worker.js";
    this.currentFrame = 0,
        this.currentFPS = 0,
        this.allFPS = 0,
        this.callbackIdle = null,
        this.callbackInitialized = null;
    var worker;
    var o = 6, n = 7, s = new Float32Array(0), l = [], h = [], d = [], u = [], c = [];
    var f = function (e) {
        for (var t = 0, r = e.length; r > t; t++)
            for (var a = e[t].wheels, i = 0, o = a.length; o > i; i++) {
                var n = a[i]
                    , s = h.length;
                h.push(n.mesh),
                    n.mesh = s
            }
    };
    var fn1 = function (e, t) {
        for (var r = (e.length - t) / n, a = l.length, i = Math.min(r, a), o = 0; i > o; o++) {
            var s = l[o]
                , h = s.position.data
                , d = s.quaternion.data;
            e[t] = h[0],
                e[t + 1] = h[1],
                e[t + 2] = h[2],
                e[t + 3] = d[0],
                e[t + 4] = d[1],
                e[t + 5] = d[2],
                e[t + 6] = d[3],
                t += n
        }
    };
    var bodies = function (e, t, physBodyNb) {
        var entitiesNb = l.length;
        if (physBodyNb !== entitiesNb) console.warn("Number of physics bodies = ", physBodyNb, " while number of rendering bodies = ", entitiesNb);
        for (var o = 0; o < Math.min(physBodyNb, entitiesNb); o++) {
            var s = l[o]
                , h = s.position.data
                , d = s.quaternion.data;
            h[0] = e[t],
                h[1] = e[t + 1],
                h[2] = e[t + 2],
                d[0] = e[t + 3],
                d[1] = e[t + 4],
                d[2] = e[t + 5],
                d[3] = e[t + 6],
                t += n
        }
        return t
    };
    var wheels = function (e, t, wheelsBodyNb) {
        var wheelsObjNb = h.length;
        if (wheelsBodyNb !== wheelsObjNb) console.warn("Number of physics wheels = ", wheelsBodyNb, " while number of rendering wheels = ", wheelsObjNb);
        for (var o = 0; o < Math.min(wheelsBodyNb, wheelsObjNb); o++) {
            var s = h[o]
                , l = s.position.data
                , d = s.quaternion.data;
            l[0] = e[t],
                l[1] = e[t + 1],
                l[2] = e[t + 2],
                d[0] = e[t + 3],
                d[1] = e[t + 4],
                d[2] = e[t + 5],
                d[3] = e[t + 6],
                t += n
        }
        return t
    };
    var vehicles = function (e, t, r) {
        var a = c.length
            , i = Math.min(r, a);
        r !== a && console.warn("Number of physics vehicles = ", r, " while number of local vehicles = ", a);
        for (var o = 0; i > o; o++) {
            var n = c[o]
                , s = e[t];
            n.speed = s,
                t += 1
        }
        return t
    };
    var S = function (e) {
        var a, n = !1;
        r && (e instanceof Float32Array ? (a = e.buffer,
            0 === e.length && a.byteLength > 0 && (e = new Float32Array(a))) : e instanceof ArrayBuffer && (a = e,
                e = new Float32Array(a),
                n = !0));
        var s = 0
            , l = e[0];
        if (l >= t.currentFrame) {
            t.currentFrame = l,
                t.currentFPS = e[1],
                t.allFPS = e[2];
            var h = e[3]
                , d = e[4]
                , u = e[5];
            s += o,
                s = bodies(e, s, h),
                s = wheels(e, s, u),
                s = vehicles(e, s, d)
        } else
            console.warn("Physics simulation frames received out of order");
        r && (n ? worker.postMessage(e, [e.buffer]) : worker.postMessage(e.buffer, [e.buffer]))
    };
    var x = function (e) {
        var r = e.data;
        if (r instanceof Float32Array || r instanceof ArrayBuffer && r.byteLength > 1)
            S(r);
        else {
            var a = r;
            "simulationIdle" === a.type ? t.callbackIdle && t.callbackIdle() : "simulationInitialized" === a.type ? t.callbackInitialized && t.callbackInitialized() : "debug" === a.type && console.log(a.content)
        }
    };
    this.loadPhysicsVehicle = loadPhysicsVehicle;
    this.applyEngineForce = function (e, t, r) {
        if (worker) {
            var a = {
                type: "applyEngineForce",
                force: e,
                vehicleId: t,
                wheelId: r
            };
            worker.postMessage(a)
        }
    };
    this.setSteering = function (e, t, r) {
        if (worker) {
            var a = {
                type: "setSteering",
                steering: e,
                vehicleId: t,
                wheelId: r
            };
            worker.postMessage(a)
        }
    };
    this.setBrake = function (e, t, r) {
        if (worker) {
            var a = {
                type: "setBrake",
                brake: e,
                vehicleId: t,
                wheelId: r
            };
            worker.postMessage(a)
        }
    };
    this.setGravity = function (e, t, r) {
        if (worker) {
            var a = {
                type: "setGravity",
                value: [e, t, r]
            };
            worker.postMessage(a)
        }
    };
    this.resetTransforms = function () {
        if (worker) {
            var e = l.length, t = e * n;
            s.length < t && (s = new Float32Array(t)),
                fn1(s, 0);
            var r = {
                type: "resetTransforms",
                nObjects: e,
                transforms: s
            };
            worker.postMessage(r)
        }
    };
    this.startPhysics = function (e) {
        l = e.objects,
            d = e.shapes,
            void 0 !== e.constraints && (u = e.constraints),
            void 0 !== e.vehicles && (c = e.vehicles,
                f(e.vehicles));
        for (var t = [], r = 0, o = l.length; o > r; r++) {
            var h = l[r]
                , m = h.properties.physics
                , v = r
                , g = m.shapeId
                , S = void 0 !== m.mass ? m.mass : 1
                , G = void 0 !== m.linearSleepThreshold ? m.linearSleepThreshold : .8
                , M = void 0 !== m.angularSleepThreshold ? m.angularSleepThreshold : 1
                , y = {
                    bodyId: v,
                    shapeId: g,
                    mass: S,
                    linearSleepThreshold: G,
                    angularSleepThreshold: M
                };
            t.push(y)
        }
        var w = l.length, D = w * n;
        s.length < D && (s = new Float32Array(D));
        fn1(s, 0);
        worker = new Worker(a);
        worker.onmessage = x;
        var X = void 0 !== e.gravity ? e.gravity : [0, -9.81, 0]
            , C = void 0 !== e.floorEnabled ? e.floorEnabled : !0
            , A = {
                type: "init",
                nObjects: w,
                transforms: s,
                objectsData: t,
                shapesData: d,
                constraintsData: u,
                vehiclesData: c,
                floorEnabled: C,
                floorSize: .5 * e.floorSize,
                floorHeight: e.floorHeight,
                gravity: X
            };
        worker.postMessage(A)
    }
}
