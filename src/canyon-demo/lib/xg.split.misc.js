/* eslint-disable */
import {XG} from "./XG.mod";
console.log("XG.split.misc");
export {};


XG.paramTypedArrayToXG = function(e) {
    var t;
    return e instanceof Float32Array ? t = XG.FloatType : e instanceof Uint32Array ? t = XG.UnsignedIntType : e instanceof Uint16Array ? t = XG.UnsignedShortType : e instanceof Uint8Array ? t = XG.UnsignedByteType : e instanceof Int32Array ? t = XG.IntType : e instanceof Int16Array ? t = XG.ShortType : e instanceof Int8Array && (t = XG.ByteType),
    t
},
XG.paramXGToTypedArray = function(e) {
    var t;
    return e === XG.FloatType ? t = Float32Array : e === XG.UnsignedIntType ? t = Uint32Array : e === XG.UnsignedShortType ? t = Uint16Array : e === XG.UnsignedByteType ? t = Uint8Array : e === XG.IntType ? t = Int32Array : e === XG.ShortType ? t = Int16Array : e === XG.ByteType && (t = Int8Array),
    t
},
XG.Projector = function() {
    var e = new XG.Matrix4;
    this.projectVector = function(t, r) {
        return r.matrixWorldInverse.getInverse(r.matrixWorld),
        e.multiply(r.projectionMatrix, r.matrixWorldInverse),
        e.multiplyVector3(t),
        t
    }
    ,
    this.unprojectVector = function(t, r) {
        return r.projectionMatrixInverse.getInverse(r.projectionMatrix),
        e.multiply(r.matrixWorld, r.projectionMatrixInverse),
        e.multiplyVector3(t),
        t
    }
},
XG.Frustum = function() {
    this.planes = [new XG.Plane, new XG.Plane, new XG.Plane, new XG.Plane, new XG.Plane, new XG.Plane]
},
XG.Frustum.prototype.setFromMatrix = function(e) {
    var t = this.planes
      , r = e.elements
      , a = r[0]
      , i = r[1]
      , o = r[2]
      , n = r[3]
      , s = r[4]
      , l = r[5]
      , h = r[6]
      , d = r[7]
      , u = r[8]
      , c = r[9]
      , f = r[10]
      , p = r[11]
      , m = r[12]
      , v = r[13]
      , g = r[14]
      , S = r[15];
    t[0].setComponents(n - a, d - s, p - u, S - m),
    t[1].setComponents(n + a, d + s, p + u, S + m),
    t[2].setComponents(n + i, d + l, p + c, S + v),
    t[3].setComponents(n - i, d - l, p - c, S - v),
    t[4].setComponents(n - o, d - h, p - f, S - g),
    t[5].setComponents(n + o, d + h, p + f, S + g);
    for (var x = 0; 6 > x; x++)
        t[x].normalize()
},
XG.Frustum.prototype.contains = function(e, t) {
    for (var r = this.planes, a = e.matrixWorld, i = a.getPosition(), o = -t.boundingSphere.radius * a.getMaxScaleOnAxis(), n = 0, s = 0; 6 > s; s++)
        if (n = r[s].distanceToPoint(i),
        o >= n)
            return !1;
    return !0
},

XG.GeometryUtils = {
    center: function(e) {
        for (var t = new XG.Box3, r = 0, a = e.length; a > r; r++) {
            var i = e[r];
            i.computeBoundingBox(),
            t.add(i.boundingBox)
        }
        var o = t.min.clone();
        o.addSelf(t.max),
        o.multiplyScalar(-.5);
        var n = new XG.Matrix4;
        n.makeTranslation(o);
        for (var r = 0, a = e.length; a > r; r++) {
            var i = e[r];
            i.applyMatrix(n)
        }
    },
    generateTerrainHeights: function(e, t, r, a) {
        if (void 0 !== a) {
            Math.seedrandom(a);
            var i = Math.srandom
        } else
            var i = Math.random;
        for (var o = function(t, r, a) {
            var i = r * s + t;
            e[i] = a
        }, n = function(t, r) {
            var a = r * s + t;
            return e[a]
        }, s = t + 1, l = t; l >= 2; l /= 2) {
            var h = l / 2;
            r /= 2;
            for (var d = 0; t > d; d += l)
                for (var u = 0; t > u; u += l) {
                    var c = n(d, u) + n(d + l, u) + n(d, u + l) + n(d + l, u + l);
                    c /= 4,
                    c += 2 * r * i() - r,
                    o(d + h, u + h, c)
                }
            for (var d = 0; t > d; d += h)
                for (var u = (d + h) % l; t > u; u += l) {
                    var c = n((d - h + s) % s, u) + n((d + h) % s, u) + n(d, (u + h) % s) + n(d, (u - h + s) % s);
                    c /= 4,
                    c += 2 * r * i() - r,
                    o(d, u, c),
                    0 === d && o(t, u, c),
                    0 === u && o(d, t, c)
                }
        }
    },
    getTerrainHeightsRange: function(e) {
        for (var t = 1 / 0, r = -1 / 0, a = 0, i = e.length; i > a; a++) {
            var o = e[a];
            t > o && (t = o),
            o > r && (r = o)
        }
        return {
            min: t,
            max: r
        }
    },
    offsetTerrainHeights: function(e, t) {
        for (var r = 0, a = e.length; a > r; r++)
            e[r] += t
    },
    centerTerrainHeights: function(e) {
        var t = XG.GeometryUtils.getTerrainHeightsRange(e)
          , r = (t.min + t.max) * -.5;
        XG.GeometryUtils.offsetTerrainHeights(e, r)
    },
    floorTerrainHeights: function(e) {
        var t = XG.GeometryUtils.getTerrainHeightsRange(e)
          , r = -t.min;
        XG.GeometryUtils.offsetTerrainHeights(e, r)
    },
    blendTerrainHeights: function(e, t, r, a) {
        for (var i = 0, o = e.length; o > i; i++) {
            var n = e[i]
              , s = t[i]
              , l = Math.floor(i / r)
              , h = i % r
              , d = a(h, l);
            e[i] = d * n + (1 - d) * s
        }
    },
    addParticleAttributes: function(e) {
        e.addAttribute("velocitySpinStart", Float32Array, 4),
        e.addAttribute("accelerationSpinSpeed", Float32Array, 4),
        e.addAttribute("startSizeEndSizeStartTimeLifeTime", Float32Array, 4)
    },
    setParticleAttributes: function(e, t) {
        var r = e.attributes.velocitySpinStart.array
          , a = e.attributes.accelerationSpinSpeed.array
          , i = e.attributes.startSizeEndSizeStartTimeLifeTime.array
          , o = {
            x: 0,
            y: 0,
            z: 0
        }
          , n = {
            x: 0,
            y: 0,
            z: 0
        }
          , s = {
            start: 0,
            speed: 0
        }
          , l = {
            start: 0,
            end: 0
        }
          , h = {
            start: 0,
            life: 0
        }
          , d = {
            velocity: o,
            acceleration: n,
            spin: s,
            size: l,
            time: h
        };
        (r.length !== a.length || r.length !== i.length || i.length !== a.length) && console.error("XG.GeometryUtils.setParticleAttributes: attributes lengths mismatch");
        for (var u = 0, c = r.length; c > u; u += 4)
            t(d),
            r[u] = o.x,
            r[u + 1] = o.y,
            r[u + 2] = o.z,
            r[u + 3] = s.start,
            a[u] = n.x,
            a[u + 1] = n.y,
            a[u + 2] = n.z,
            a[u + 3] = s.speed,
            i[u] = l.start,
            i[u + 1] = l.end,
            i[u + 2] = h.start,
            i[u + 3] = h.life
    }
},
XG.Node = function() {
    this.id = XG.NodeIdCount++,
    this.name = "",
    this.properties = {},
    this.parent = void 0,
    this.children = [],
    this.transformChildren = !0,
    this.position = new XG.Vector3,
    this.rotation = new XG.Vector3,
    this.scale = new XG.Vector3(1,1,1),
    this.up = new XG.Vector3(0,1,0),
    this.eulerOrder = XG.Node.defaultEulerOrder,
    this.renderDepth = null,
    this.rotationAutoUpdate = !0,
    this.matrix = new XG.Matrix4,
    this.matrixWorld = new XG.Matrix4,
    this.matrixAutoUpdate = !0,
    this.matrixWorldNeedsUpdate = !0,
    this.quaternion = new XG.Quaternion,
    this.useQuaternion = !1,
    this.visible = !0,
    this.enabled = !0,
    this.castShadow = !1,
    this.receiveShadow = !1,
    this.frustumCulled = !0
},
XG.Node.prototype = {
    constructor: XG.Node,
    applyMatrix: function(e) {
        this.matrix.multiply(e, this.matrix),
        this.scale.getScaleFromMatrix(this.matrix);
        var t = (new XG.Matrix4).extractRotation(this.matrix);
        this.rotation.setEulerFromRotationMatrix(t, this.eulerOrder),
        this.position.getPositionFromMatrix(this.matrix)
    },
    translate: function(e, t) {
        this.matrix.rotateAxis(t),
        this.position.addSelf(t.multiplyScalar(e))
    },
    translateX: function(e) {
        this.translate(e, XG.Vector3.xAxis.clone())
    },
    translateY: function(e) {
        this.translate(e, XG.Vector3.yAxis.clone())
    },
    translateZ: function(e) {
        this.translate(e, XG.Vector3.zAxis.clone())
    },
    localToWorld: function(e) {
        return this.matrixWorld.multiplyVector3(e)
    },
    worldToLocal: function(e) {
        return XG.Node.__m1.getInverse(this.matrixWorld).multiplyVector3(e)
    },
    lookAt: function(e) {
        this.matrix.lookAt(e, this.position, this.up),
        this.rotationAutoUpdate && (this.useQuaternion === !1 ? this.rotation.setEulerFromRotationMatrix(this.matrix, this.eulerOrder) : this.quaternion.copy(this.matrix.decompose()[1]))
    },
    add: function(e) {
        if (e === this)
            return void console.warn("XG.Node.add: A node can't be added as a child of itself.");
        if (e instanceof XG.Node) {
            void 0 !== e.parent && e.parent.remove(e),
            e.parent = this,
            this.children.push(e);
            var t = this.getTopParent();
            void 0 !== t && t instanceof XG.Scene && t.__addNode(e)
        }
    },
    remove: function(e) {
        var t = this.children.indexOf(e);
        if (-1 !== t) {
            e.parent = void 0,
            this.children.splice(t, 1);
            var r = this.getTopParent();
            void 0 !== r && r instanceof XG.Scene && r.__removeNode(e)
        }
    },
    traverse: function(e) {
        e(this);
        for (var t = this.children, r = 0, a = t.length; a > r; r++)
            t[r].traverse(e)
    },
    getChildByName: function(e, t) {
        for (var r = 0, a = this.children.length; a > r; r++) {
            var i = this.children[r];
            if (i.name === e)
                return i;
            if (t === !0 && (i = i.getChildByName(e, t),
            void 0 !== i))
                return i
        }
        return void 0
    },
    getDescendants: function(e) {
        void 0 === e && (e = []),
        Array.prototype.push.apply(e, this.children);
        for (var t = 0, r = this.children.length; r > t; t++)
            this.children[t].getDescendants(e);
        return e
    },
    getTopParent: function() {
        for (var e = this; void 0 !== e.parent; )
            e = e.parent;
        return e
    },
    updateMatrix: function() {
        this.useQuaternion === !1 && this.quaternion.setFromEuler(this.rotation, this.eulerOrder),
        this.matrix.compose(this.position, this.quaternion, this.scale),
        this.matrixWorldNeedsUpdate = !0
    },
    updateMatrixWorld: function(e) {
        this.matrixAutoUpdate === !0 && this.updateMatrix(),
        (this.matrixWorldNeedsUpdate === !0 || e === !0) && (this.parent && this.parent.transformChildren ? this.matrixWorld.multiply(this.parent.matrixWorld, this.matrix) : this.matrixWorld.copy(this.matrix),
        this.matrixWorldNeedsUpdate = !1,
        e = !0);
        for (var t = this.children, r = 0, a = t.length; a > r; r++)
            t[r].updateMatrixWorld(e)
    },
    clone: function(e) {
        void 0 === e && (e = new XG.Node),
        e.name = this.name,
        e.up.copy(this.up),
        e.position.copy(this.position),
        e.rotation instanceof XG.Vector3 && e.rotation.copy(this.rotation),
        e.eulerOrder = this.eulerOrder,
        e.scale.copy(this.scale),
        e.renderDepth = this.renderDepth,
        e.rotationAutoUpdate = this.rotationAutoUpdate,
        e.matrix.copy(this.matrix),
        e.matrixWorld.copy(this.matrixWorld),
        e.matrixAutoUpdate = this.matrixAutoUpdate,
        e.matrixWorldNeedsUpdate = this.matrixWorldNeedsUpdate,
        e.quaternion.copy(this.quaternion),
        e.useQuaternion = this.useQuaternion,
        e.visible = this.visible,
        e.castShadow = this.castShadow,
        e.receiveShadow = this.receiveShadow,
        e.frustumCulled = this.frustumCulled;
        for (var t = 0; t < this.children.length; t++) {
            var r = this.children[t];
            e.add(r.clone())
        }
        return e
    }
},
XG.Node.__m1 = new XG.Matrix4,
XG.Node.defaultEulerOrder = XG.xyzOrder,
XG.NodeIdCount = 0,
XG.Bone = function(e) {
    XG.Node.call(this),
    this.skin = e,
    this.skinMatrix = new XG.Matrix4
},
XG.Bone.prototype = Object.create(XG.Node.prototype),
XG.Bone.prototype.update = function(e, t) {
    this.matrixAutoUpdate && (t |= this.updateMatrix()),
    (t || this.matrixWorldNeedsUpdate) && (e ? this.skinMatrix.multiply(e, this.matrix) : this.skinMatrix.copy(this.matrix),
    this.matrixWorldNeedsUpdate = !1,
    t = !0);
    for (var r = 0, a = this.children.length; a > r; r++)
        this.children[r].update(this.skinMatrix, t)
},
XG.Scene = function() {
    XG.Node.call(this),
    this.fog = null,
    this.heightFog = null,
    this.matrixAutoUpdate = !1,
    this.transformChildren = !1,
    this.__objects = [],
    this.__lights = [],
    this.__objectsAdded = [],
    this.__objectsRemoved = []
},
XG.Scene.prototype = Object.create(XG.Node.prototype),
XG.Scene.prototype.__addNode = function(e) {
    if (e instanceof XG.Light)
        -1 === this.__lights.indexOf(e) && this.__lights.push(e),
        e.target && void 0 === e.target.parent && this.add(e.target);
    else if (!(e instanceof XG.Camera || e instanceof XG.Bone) && -1 === this.__objects.indexOf(e)) {
        this.__objects.push(e),
        this.__objectsAdded.push(e);
        var t = this.__objectsRemoved.indexOf(e);
        -1 !== t && this.__objectsRemoved.splice(t, 1)
    }
    for (var r = 0; r < e.children.length; r++)
        this.__addNode(e.children[r])
},
XG.Scene.prototype.__removeNode = function(e) {
    if (e instanceof XG.Light) {
        var t = this.__lights.indexOf(e);
        -1 !== t && this.__lights.splice(t, 1)
    } else if (!(e instanceof XG.Camera)) {
        var t = this.__objects.indexOf(e);
        if (-1 !== t) {
            this.__objects.splice(t, 1),
            this.__objectsRemoved.push(e);
            var r = this.__objectsAdded.indexOf(e);
            -1 !== r && this.__objectsAdded.splice(r, 1)
        }
    }
    for (var a = 0; a < e.children.length; a++)
        this.__removeNode(e.children[a])
},
XG.Gyroscope = function() {
    XG.Node.call(this)
},
XG.Gyroscope.prototype = Object.create(XG.Node.prototype),
XG.Gyroscope.prototype.updateMatrixWorld = function(e) {
    this.matrixAutoUpdate && this.updateMatrix(),
    (this.matrixWorldNeedsUpdate || e) && (this.parent ? (this.matrixWorld.multiply(this.parent.matrixWorld, this.matrix),
    this.matrixWorld.decompose(this.translationWorld, this.rotationWorld, this.scaleWorld),
    this.matrix.decompose(this.translationObject, this.rotationObject, this.scaleObject),
    this.matrixWorld.compose(this.translationWorld, this.rotationObject, this.scaleWorld)) : this.matrixWorld.copy(this.matrix),
    this.matrixWorldNeedsUpdate = !1,
    e = !0);
    for (var t = 0, r = this.children.length; r > t; t++)
        this.children[t].updateMatrixWorld(e)
},
XG.Gyroscope.prototype.translationWorld = new XG.Vector3,
XG.Gyroscope.prototype.translationObject = new XG.Vector3,
XG.Gyroscope.prototype.rotationWorld = new XG.Quaternion,
XG.Gyroscope.prototype.rotationObject = new XG.Quaternion,
XG.Gyroscope.prototype.scaleWorld = new XG.Vector3,
XG.Gyroscope.prototype.scaleObject = new XG.Vector3,
XG.Mesh = function(e, t) {
    XG.Node.call(this),
    this.geometries = e instanceof Array ? e : e instanceof XG.Geometry ? [e] : [],
    this.materials = t instanceof Array ? t : t instanceof XG.Material ? [t] : [];
    for (var r = 0, a = this.geometries.length; a > r; r++) {
        var i = this.geometries[r];
        null === i.boundingSphere && i.computeBoundingSphere()
    }
},
XG.Mesh.prototype = Object.create(XG.Node.prototype),
XG.Mesh.prototype.clone = function(e) {
    return void 0 === e && (e = new XG.Mesh(this.geometries,this.materials)),
    XG.Node.prototype.clone.call(this, e),
    e
},
XG.MorphMesh = function(e, t) {
    XG.Mesh.call(this, e, t),
    this.animationsMap = {},
    this.animationsList = [];
    var r = this.geometries[0]
      , a = r.morphTargets.length
      , i = "__default"
      , o = 0
      , n = a - 1
      , s = a / 1;
    this.createAnimation(i, o, n, s),
    this.setAnimationWeight(i, 1),
    this.morphTargetInfluences = new Float32Array(r.morphTargets.length)
},
XG.MorphMesh.prototype = Object.create(XG.Mesh.prototype),
XG.MorphMesh.prototype.createAnimation = function(e, t, r, a) {
    var i = {
        startFrame: t,
        endFrame: r,
        length: r - t + 1,
        fps: a,
        duration: (r - t) / a,
        lastFrame: 0,
        currentFrame: 0,
        active: !1,
        time: 0,
        direction: 1,
        weight: 1,
        directionBackwards: !1,
        mirroredLoop: !1
    };
    this.animationsMap[e] = i,
    this.animationsList.push(i)
},
XG.MorphMesh.prototype.autoCreateAnimations = function(e) {
    for (var t, r = /([a-z]+)(\d+)/, a = {}, i = this.geometries[0], o = 0, n = i.morphTargets.length; n > o; o++) {
        var s = i.morphTargets[o]
          , l = s.name.match(r);
        if (l && l.length > 1) {
            {
                var h = l[1];
                l[2]
            }
            a[h] || (a[h] = {
                start: 1 / 0,
                end: -1 / 0
            });
            var d = a[h];
            o < d.start && (d.start = o),
            o > d.end && (d.end = o),
            t || (t = h)
        }
    }
    for (var h in a) {
        var d = a[h];
        this.createAnimation(h, d.start, d.end, e)
    }
    this.firstAnimation = t
},
XG.MorphMesh.prototype.setAnimationDirectionForward = function(e) {
    var t = this.animationsMap[e];
    t && (t.direction = 1,
    t.directionBackwards = !1)
},
XG.MorphMesh.prototype.setAnimationDirectionBackward = function(e) {
    var t = this.animationsMap[e];
    t && (t.direction = -1,
    t.directionBackwards = !0)
},
XG.MorphMesh.prototype.setAnimationFPS = function(e, t) {
    var r = this.animationsMap[e];
    r && (r.fps = t,
    r.duration = (r.end - r.start) / r.fps)
},
XG.MorphMesh.prototype.setAnimationDuration = function(e, t) {
    var r = this.animationsMap[e];
    r && (r.duration = t,
    r.fps = (r.end - r.start) / r.duration)
},
XG.MorphMesh.prototype.setAnimationWeight = function(e, t) {
    var r = this.animationsMap[e];
    r && (r.weight = t)
},
XG.MorphMesh.prototype.setAnimationTime = function(e, t) {
    var r = this.animationsMap[e];
    r && (r.time = t)
},
XG.MorphMesh.prototype.getAnimationTime = function(e) {
    var t = 0
      , r = this.animationsMap[e];
    return r && (t = r.time),
    t
},
XG.MorphMesh.prototype.getAnimationDuration = function(e) {
    var t = -1
      , r = this.animationsMap[e];
    return r && (t = r.duration),
    t
},
XG.MorphMesh.prototype.playAnimation = function(e) {
    var t = this.animationsMap[e];
    t ? (t.time = 0,
    t.active = !0) : console.warn("animation[" + e + "] undefined")
},
XG.MorphMesh.prototype.stopAnimation = function(e) {
    var t = this.animationsMap[e];
    t && (t.active = !1)
},
XG.MorphMesh.prototype.update = function(e) {
    for (var t = 0, r = this.animationsList.length; r > t; t++) {
        var a = this.animationsList[t];
        if (a.active) {
            var i = a.duration / a.length;
            a.time += a.direction * e,
            a.mirroredLoop ? (a.time > a.duration || a.time < 0) && (a.direction *= -1,
            a.time > a.duration && (a.time = a.duration,
            a.directionBackwards = !0),
            a.time < 0 && (a.time = 0,
            a.directionBackwards = !1)) : (a.time = a.time % a.duration,
            a.time < 0 && (a.time += a.duration));
            var o = a.startFrame + XG.Math.clamp(Math.floor(a.time / i), 0, a.length - 1)
              , n = a.weight;
            o !== a.currentFrame && (this.morphTargetInfluences[a.lastFrame] = 0,
            this.morphTargetInfluences[a.currentFrame] = 1 * n,
            this.morphTargetInfluences[o] = 0,
            a.lastFrame = a.currentFrame,
            a.currentFrame = o);
            var s = a.time % i / i;
            a.directionBackwards && (s = 1 - s),
            this.morphTargetInfluences[a.currentFrame] = s * n,
            this.morphTargetInfluences[a.lastFrame] = (1 - s) * n
        }
    }
},
XG.MD2Character = function() {
    function e(e, t) {
        for (var a = [], i = 0; i < t.length; i++)
            a[i] = XG.ImageUtils.loadTexture(e + t[i], r),
            a[i].name = t[i];
        return a
    }
    function t(e, t) {
        var r = (XG.ImageUtils.generateDataTexture(1, 1, new XG.Color(16777215)),
        new XG.PhongMaterial({
            color: 16777215,
            specular: 1118481,
            shininess: 50,
            map: t,
            morphTargets: !0,
            morphNormals: !0,
            metal: !0
        }));
        r.wrapAround = !0;
        for (var a = [], o = 0, n = e.length; n > o; o++)
            a[o] = r;
        var s = new XG.MorphMesh(e,a);
        return s.rotation.setY(-Math.PI / 2),
        s.autoCreateAnimations(i.animationFPS),
        s
    }
    function r() {
        i.loadCounter -= 1,
        0 === i.loadCounter && i.onLoadComplete()
    }
    function a(e) {
        return 1 === e ? 1 : -Math.pow(2, -10 * e) + 1
    }
    var i = this;
    this.scale = 1,
    this.animationFPS = 6,
    this.transitionFrames = 15,
    this.maxSpeed = 275,
    this.maxReverseSpeed = -275,
    this.frontAcceleration = 600,
    this.backAcceleration = 600,
    this.frontDecceleration = 600,
    this.angularSpeed = 2.5,
    this.root = new XG.Node,
    this.meshBody = null,
    this.meshWeapon = null,
    this.controls = null,
    this.skinsBody = [],
    this.skinsWeapon = [],
    this.weapons = [],
    this.currentSkin = void 0,
    this.onLoadComplete = function() {}
    ,
    this.meshes = [],
    this.animations = {},
    this.loadCounter = 0,
    this.speed = 0,
    this.bodyOrientation = 0,
    this.walkSpeed = this.maxSpeed,
    this.crouchSpeed = .5 * this.maxSpeed,
    this.activeAnimation = null,
    this.oldAnimation = null,
    this.enableShadows = function(e) {
        for (var t = 0; t < this.meshes.length; t++)
            this.meshes[t].castShadow = e,
            this.meshes[t].receiveShadow = e
    }
    ,
    this.setVisible = function(e) {
        for (var t = 0; t < this.meshes.length; t++)
            this.meshes[t].visible = e,
            this.meshes[t].visible = e
    }
    ,
    this.shareParts = function(e) {
        this.animations = e.animations,
        this.walkSpeed = e.walkSpeed,
        this.crouchSpeed = e.crouchSpeed,
        this.skinsBody = e.skinsBody,
        this.skinsWeapon = e.skinsWeapon;
        var r = t(e.meshBody.geometries, this.skinsBody[0]);
        r.scale.set(this.scale, this.scale, this.scale),
        this.root.position.data[1] = e.root.position.data[1],
        this.root.add(r),
        this.meshBody = r,
        this.meshes.push(r);
        for (var a = 0; a < e.weapons.length; a++) {
            var i = t(e.weapons[a].geometries, this.skinsWeapon[a]);
            i.scale.set(this.scale, this.scale, this.scale),
            i.visible = !1,
            i.name = e.weapons[a].name,
            this.root.add(i),
            this.weapons[a] = i,
            this.meshWeapon = i,
            this.meshes.push(i)
        }
    }
    ,
    this.loadParts = function(a) {
        this.animations = a.animations,
        this.walkSpeed = a.walkSpeed,
        this.crouchSpeed = a.crouchSpeed,
        this.loadCounter = 2 * a.weapons.length + a.skins.length + 1;
        for (var o = [], n = 0; n < a.weapons.length; n++)
            o[n] = a.weapons[n][1];
        this.skinsBody = e(a.baseUrl + "skins/", a.skins),
        this.skinsWeapon = e(a.baseUrl + "skins/", o);
        var s = new XG.JSONLoader;
        s.load(a.baseUrl + a.body, function(e) {
            for (var a = 0, o = e.length; o > a; a++) {
                var n = e[a];
                n.computeBoundingBox()
            }
            i.root.position.data[1] = -i.scale * n.boundingBox.min.data[1];
            var s = t(n, i.skinsBody[0]);
            s.scale.multiplyScalar(i.scale),
            i.root.add(s),
            i.meshBody = s,
            i.meshes.push(s),
            r()
        });
        for (var l = function(e, a) {
            return function(o) {
                var n = t(o, i.skinsWeapon[e]);
                n.scale.set(i.scale, i.scale, i.scale),
                n.visible = !1,
                n.name = a,
                i.root.add(n),
                i.weapons[e] = n,
                i.meshWeapon = n,
                i.meshes.push(n),
                r()
            }
        }, n = 0; n < a.weapons.length; n++)
            s.load(a.baseUrl + a.weapons[n][0], l(n, a.weapons[n][0]))
    }
    ,
    this.setPlaybackRate = function(e) {
        this.meshBody && (this.meshBody.duration = this.meshBody.baseDuration / e),
        this.meshWeapon && (this.meshWeapon.duration = this.meshWeapon.baseDuration / e)
    }
    ,
    this.setSkin = function(e) {
        if (this.meshBody) {
            for (var t = 0, r = this.meshBody.materials.length; r > t; t++) {
                var a = this.meshBody.materials[t];
                a.map = this.skinsBody[e]
            }
            this.currentSkin = e
        }
    }
    ,
    this.setWeapon = function(e) {
        for (var t = 0; t < this.weapons.length; t++)
            this.weapons[t].visible = !1;
        var r = this.weapons[e];
        r && (r.visible = !0,
        this.meshWeapon = r,
        this.activeAnimation && (r.playAnimation(this.activeAnimation),
        this.meshWeapon.setAnimationTime(this.activeAnimation, this.meshBody.getAnimationTime(this.activeAnimation))))
    }
    ,
    this.setAnimation = function(e) {
        e !== this.activeAnimation && e && (this.meshBody && (this.meshBody.setAnimationWeight(e, 0),
        this.meshBody.playAnimation(e),
        this.oldAnimation = this.activeAnimation,
        this.activeAnimation = e,
        this.blendCounter = this.transitionFrames),
        this.meshWeapon && (this.meshWeapon.setAnimationWeight(e, 0),
        this.meshWeapon.playAnimation(e)))
    }
    ,
    this.update = function(e) {
        this.controls && this.updateMovementModel(e),
        this.animations && (this.updateBehaviors(e),
        this.updateAnimations(e))
    }
    ,
    this.updateAnimations = function(e) {
        var t = 1;
        this.blendCounter > 0 && (t = (this.transitionFrames - this.blendCounter) / this.transitionFrames,
        this.blendCounter -= 1),
        this.meshBody && (this.meshBody.update(e),
        this.meshBody.setAnimationWeight(this.activeAnimation, t),
        this.meshBody.setAnimationWeight(this.oldAnimation, 1 - t)),
        this.meshWeapon && (this.meshWeapon.update(e),
        this.meshWeapon.setAnimationWeight(this.activeAnimation, t),
        this.meshWeapon.setAnimationWeight(this.oldAnimation, 1 - t))
    }
    ,
    this.updateBehaviors = function() {
        var e, t, r = this.controls, a = this.animations;
        r.crouch ? (e = a.crouchMove,
        t = a.crouchIdle) : (e = a.move,
        t = a.idle),
        r.jump && (e = a.jump,
        t = a.jump),
        r.attack && (r.crouch ? (e = a.crouchAttack,
        t = a.crouchAttack) : (e = a.attack,
        t = a.attack)),
        (r.moveForward || r.moveBackward || r.moveLeft || r.moveRight) && this.activeAnimation !== e && this.setAnimation(e),
        Math.abs(this.speed) < .2 * this.maxSpeed && !(r.moveLeft || r.moveRight || r.moveForward || r.moveBackward) && this.activeAnimation !== t && this.setAnimation(t),
        r.moveForward && (this.meshBody && (this.meshBody.setAnimationDirectionForward(this.activeAnimation),
        this.meshBody.setAnimationDirectionForward(this.oldAnimation)),
        this.meshWeapon && (this.meshWeapon.setAnimationDirectionForward(this.activeAnimation),
        this.meshWeapon.setAnimationDirectionForward(this.oldAnimation))),
        r.moveBackward && (this.meshBody && (this.meshBody.setAnimationDirectionBackward(this.activeAnimation),
        this.meshBody.setAnimationDirectionBackward(this.oldAnimation)),
        this.meshWeapon && (this.meshWeapon.setAnimationDirectionBackward(this.activeAnimation),
        this.meshWeapon.setAnimationDirectionBackward(this.oldAnimation)))
    }
    ,
    this.updateMovementModel = function(e) {
        var t = this.controls;
        this.maxSpeed = t.crouch ? this.crouchSpeed : this.walkSpeed,
        this.maxReverseSpeed = -this.maxSpeed,
        t.moveForward && (this.speed = XG.Math.clamp(this.speed + e * this.frontAcceleration, this.maxReverseSpeed, this.maxSpeed)),
        t.moveBackward && (this.speed = XG.Math.clamp(this.speed - e * this.backAcceleration, this.maxReverseSpeed, this.maxSpeed));
        var r = 1;
        if (t.moveLeft && (this.bodyOrientation += e * this.angularSpeed,
        this.speed = XG.Math.clamp(this.speed + r * e * this.frontAcceleration, this.maxReverseSpeed, this.maxSpeed)),
        t.moveRight && (this.bodyOrientation -= e * this.angularSpeed,
        this.speed = XG.Math.clamp(this.speed + r * e * this.frontAcceleration, this.maxReverseSpeed, this.maxSpeed)),
        !t.moveForward && !t.moveBackward)
            if (this.speed > 0) {
                var i = a(this.speed / this.maxSpeed);
                this.speed = XG.Math.clamp(this.speed - i * e * this.frontDecceleration, 0, this.maxSpeed)
            } else {
                var i = a(this.speed / this.maxReverseSpeed);
                this.speed = XG.Math.clamp(this.speed + i * e * this.backAcceleration, this.maxReverseSpeed, 0)
            }
        var o = this.speed * e;
        this.root.position.data[0] += Math.sin(this.bodyOrientation) * o,
        this.root.position.data[2] += Math.cos(this.bodyOrientation) * o,
        this.root.rotation.data[1] = this.bodyOrientation
    }
},
XG.SkinnedCharacter = function(e) {
    function t(e) {
        return 1 === e ? 1 : -Math.pow(2, -10 * e) + 1
    }
    this.config = e,
    this.transitionFrames = 15,
    this.controls = null,
    this.root = new XG.Node,
    this.meshes = [],
    this.animations = {},
    this.speed = 0,
    this.bodyOrientation = 0,
    this.activeAnimation = null,
    this.oldAnimation = null,
    this.animations = e.animations,
    this.walkSpeed = void 0 !== e.walkSpeed ? e.walkSpeed : 275,
    this.crouchSpeed = void 0 !== e.crouchSpeed ? e.crouchSpeed : 137.5,
    this.angularSpeed = void 0 !== e.angularSpeed ? e.angularSpeed : 2.5,
    this.frontAcceleration = void 0 !== e.frontAcceleration ? e.frontAcceleration : 600,
    this.frontDecceleration = void 0 !== e.frontDecceleration ? e.frontDecceleration : 600,
    this.backAcceleration = void 0 !== e.backAcceleration ? e.backAcceleration : 600,
    this.maxSpeed = this.walkSpeed,
    this.maxReverseSpeed = -this.maxSpeed,
    this.addMesh = function(e) {
        this.root.add(e),
        this.meshes.push(e)
    }
    ,
    this.enableShadows = function(e) {
        for (var t = 0; t < this.meshes.length; t++) {
            var r = this.meshes[t];
            r.castShadow = e,
            r.receiveShadow = e
        }
    }
    ,
    this.setVisible = function(e) {
        for (var t = 0; t < this.meshes.length; t++) {
            var r = this.meshes[t];
            r.visible = e,
            r.visible = e
        }
    }
    ,
    this.setAnimation = function(e) {
        if (e !== this.activeAnimation && e)
            for (var t = 0, r = this.meshes.length; r > t; t++) {
                var a = this.meshes[t];
                a.setAnimationWeight(e, 0),
                a.playAnimation(e),
                this.oldAnimation = this.activeAnimation,
                this.activeAnimation = e,
                this.blendCounter = this.transitionFrames
            }
    }
    ,
    this.update = function(e) {
        this.controls && this.updateMovementModel(e),
        this.animations && (this.updateBehaviors(e),
        this.updateAnimations(e))
    }
    ,
    this.updateAnimations = function(e) {
        var t = 1;
        this.blendCounter > 0 && (t = (this.transitionFrames - this.blendCounter) / this.transitionFrames,
        this.blendCounter -= 1);
        for (var r = 0, a = this.meshes.length; a > r; r++) {
            var i = this.meshes[r];
            i.setAnimationWeight(this.activeAnimation, t),
            i.setAnimationWeight(this.oldAnimation, 1 - t),
            i.update(e)
        }
    }
    ,
    this.updateBehaviors = function() {
        var e, t, r = this.controls, a = this.animations;
        if (r.crouch ? (e = a.crouchMove,
        t = a.crouchIdle) : (e = a.move,
        t = a.idle),
        r.jump && (e = a.jump,
        t = a.jump),
        r.attack && (r.crouch ? (e = a.crouchAttack,
        t = a.crouchAttack) : (e = a.attack,
        t = a.attack)),
        (r.moveForward || r.moveBackward || r.moveLeft || r.moveRight) && this.activeAnimation !== e && this.setAnimation(e),
        Math.abs(this.speed) < .2 * this.maxSpeed && !(r.moveLeft || r.moveRight || r.moveForward || r.moveBackward) && this.activeAnimation !== t && this.setAnimation(t),
        r.moveForward)
            for (var i = 0, o = this.meshes.length; o > i; i++) {
                var n = this.meshes[i];
                n.setAnimationDirectionForward(this.activeAnimation),
                n.setAnimationDirectionForward(this.oldAnimation)
            }
        if (r.moveBackward)
            for (var i = 0, o = this.meshes.length; o > i; i++) {
                var n = this.meshes[i];
                n.setAnimationDirectionBackward(this.activeAnimation),
                n.setAnimationDirectionBackward(this.oldAnimation)
            }
    }
    ,
    this.updateMovementModel = function(e) {
        var r = this.controls;
        this.maxSpeed = r.crouch ? this.crouchSpeed : this.walkSpeed,
        this.maxReverseSpeed = -this.maxSpeed,
        r.moveForward && (this.speed = XG.Math.clamp(this.speed + e * this.frontAcceleration, this.maxReverseSpeed, this.maxSpeed)),
        r.moveBackward && (this.speed = XG.Math.clamp(this.speed - e * this.backAcceleration, this.maxReverseSpeed, this.maxSpeed));
        var a = 1;
        if (r.moveLeft && (this.bodyOrientation += e * this.angularSpeed,
        this.speed = XG.Math.clamp(this.speed + a * e * this.frontAcceleration, this.maxReverseSpeed, this.maxSpeed)),
        r.moveRight && (this.bodyOrientation -= e * this.angularSpeed,
        this.speed = XG.Math.clamp(this.speed + a * e * this.frontAcceleration, this.maxReverseSpeed, this.maxSpeed)),
        !r.moveForward && !r.moveBackward)
            if (this.speed > 0) {
                var i = t(this.speed / this.maxSpeed);
                this.speed = XG.Math.clamp(this.speed - i * e * this.frontDecceleration, 0, this.maxSpeed)
            } else {
                var i = t(this.speed / this.maxReverseSpeed);
                this.speed = XG.Math.clamp(this.speed + i * e * this.backAcceleration, this.maxReverseSpeed, 0)
            }
        var o = this.speed * e;
        this.root.position.data[0] += Math.sin(this.bodyOrientation) * o,
        this.root.position.data[2] += Math.cos(this.bodyOrientation) * o,
        this.root.rotation.data[1] = this.bodyOrientation
    }
},
XG.SkinnedMesh = function(e, t, r) {
    XG.Mesh.call(this, e, t),
    this.useVertexTexture = void 0 !== r ? r : !0,
    this.animations = {},
    this.animationsList = [],
    this.identityMatrix = new XG.Matrix4,
    this.bones = [],
    this.boneMatrices = [];
    var a = this.geometries[0];
    if (a) {
        var i = a.bones
          , o = a.animations;
        if (i) {
            var n, s, l, h, d, u;
            for (n = 0; n < i.length; n++)
                l = i[n],
                h = l.pos,
                d = l.rotq,
                u = l.scl,
                s = this.addBone(),
                s.name = l.name,
                s.position.set(h[0], h[1], h[2]),
                s.quaternion.set(d[0], d[1], d[2], d[3]),
                s.useQuaternion = !0,
                void 0 !== u ? s.scale.set(u[0], u[1], u[2]) : s.scale.set(1, 1, 1);
            for (n = 0; n < this.bones.length; n++)
                l = i[n],
                s = this.bones[n],
                -1 === l.parent ? this.add(s) : this.bones[l.parent].add(s);
            var c = this.bones.length;
            if (this.useVertexTexture) {
                var f;
                f = c > 256 ? 64 : c > 64 ? 32 : c > 16 ? 16 : 8,
                this.boneTextureWidth = f,
                this.boneTextureHeight = f,
                this.boneMatrices = new Float32Array(this.boneTextureWidth * this.boneTextureHeight * 4),
                this.boneTexture = new XG.DataTexture(this.boneMatrices,this.boneTextureWidth,this.boneTextureHeight,XG.RGBAFormat,XG.FloatType),
                this.boneTexture.minFilter = XG.NearestFilter,
                this.boneTexture.magFilter = XG.NearestFilter,
                this.boneTexture.generateMipmaps = !1,
                this.boneTexture.flipY = !1
            } else
                this.boneMatrices = new Float32Array(16 * c);
            this.pose()
        }
        if (o)
            for (var p = 0, m = o.length; m > p; p++) {
                var v = o[p]
                  , g = new XG.Animation(this,v);
                this.animations[v.name] = g,
                this.animationsList.push(g)
            }
    }
},
XG.SkinnedMesh.prototype = Object.create(XG.Mesh.prototype),
XG.SkinnedMesh.prototype.playAnimation = function(e) {
    void 0 !== this.animations[e] && this.animations[e].play()
},
XG.SkinnedMesh.prototype.setAnimationWeight = function(e, t) {
    void 0 !== this.animations[e] && this.animations[e].setWeight(t)
},
XG.SkinnedMesh.prototype.setAnimationDirectionForward = function(e) {
    void 0 !== this.animations[e] && this.animations[e].setDirectionForward()
},
XG.SkinnedMesh.prototype.setAnimationDirectionBackward = function(e) {
    void 0 !== this.animations[e] && this.animations[e].setDirectionBackward()
},
XG.SkinnedMesh.prototype.update = function(e) {
    for (var t = this.bones, r = 0, a = t.length; a > r; r++) {
        var i = t[r];
        i.firstAnimationFlag = !0
    }
    for (var r = 0, a = this.animationsList.length; a > r; r++) {
        var o = this.animationsList[r];
        o.update(e)
    }
},
XG.SkinnedMesh.prototype.addBone = function(e) {
    return void 0 === e && (e = new XG.Bone(this)),
    this.bones.push(e),
    e
},
XG.SkinnedMesh.prototype.updateMatrixWorld = function(e) {
    this.matrixAutoUpdate && this.updateMatrix(),
    (this.matrixWorldNeedsUpdate || e) && (this.parent ? this.matrixWorld.multiply(this.parent.matrixWorld, this.matrix) : this.matrixWorld.copy(this.matrix),
    this.matrixWorldNeedsUpdate = !1,
    e = !0);
    for (var t = 0, r = this.children.length; r > t; t++) {
        var a = this.children[t];
        a instanceof XG.Bone ? a.update(this.identityMatrix, !1) : a.updateMatrixWorld(!0)
    }
    if (void 0 == this.boneInverses) {
        this.boneInverses = [];
        for (var i = 0, o = this.bones.length; o > i; i++) {
            var n = new XG.Matrix4;
            n.getInverse(this.bones[i].skinMatrix),
            this.boneInverses.push(n)
        }
    }
    for (var i = 0, o = this.bones.length; o > i; i++)
        XG.SkinnedMesh.offsetMatrix.multiply(this.bones[i].skinMatrix, this.boneInverses[i]),
        XG.SkinnedMesh.offsetMatrix.flattenToArrayOffset(this.boneMatrices, 16 * i);
    this.useVertexTexture && (this.boneTexture.needsUpdate = !0)
},
XG.SkinnedMesh.prototype.pose = function() {
    this.updateMatrixWorld(!0);
    for (var e, t, r, a, i, o = 0, n = this.geometries.length; n > o; o++)
        for (var s = this.geometries[o], l = s.attributes.skinWeight.array, h = 0, d = l.length; d > h; h += 4)
            e = l[h],
            t = l[h + 1],
            r = l[h + 2],
            a = l[h + 3],
            i = 1 / (Math.abs(e) + Math.abs(t) + Math.abs(r) + Math.abs(a)),
            1 / 0 !== i ? (l[h] *= i,
            l[h + 1] *= i,
            l[h + 2] *= i,
            l[h + 3] *= i) : l[h] = 1
},
XG.SkinnedMesh.prototype.clone = function(e) {
    return void 0 === e && (e = new XG.SkinnedMesh(this.geometries,this.materials,this.useVertexTexture)),
    XG.Mesh.prototype.clone.call(this, e),
    e
},
XG.SkinnedMesh.offsetMatrix = new XG.Matrix4,
XG.TriangleStrip = function(e, t) {
    XG.Mesh.call(this, e, t)
},
XG.TriangleStrip.prototype = Object.create(XG.Mesh.prototype),
XG.TriangleStrip.prototype.clone = function(e) {
    return void 0 === e && (e = new XG.TriangleStrip(this.geometries,this.materials)),
    XG.Mesh.prototype.clone.call(this, e),
    e
},
XG.Particles = function(e, t) {
    XG.Node.call(this),
    this.geometries = e instanceof Array ? e : e instanceof XG.Geometry ? [e] : [],
    this.materials = t instanceof Array ? t : t instanceof XG.Material ? [t] : [];
    for (var r = 0, a = this.geometries.length; a > r; r++) {
        var i = this.geometries[r];
        null === i.boundingSphere && i.computeBoundingSphere()
    }
    this.sortParticles = !1,
    this.frustumCulled = !1
},
XG.Particles.prototype = Object.create(XG.Node.prototype),
XG.Particles.prototype.clone = function(e) {
    return void 0 === e && (e = new XG.Particles(this.geometries,this.materials)),
    e.sortParticles = this.sortParticles,
    e.frustumCulled = this.frustumCulled,
    XG.Node.prototype.clone.call(this, e),
    e
},
XG.ImmediateRenderObject = function() {
    XG.Node.call(this),
    this.boundingSphere = new XG.Sphere,
    this.render = function() {}
},
XG.ImmediateRenderObject.prototype = Object.create(XG.Node.prototype),
XG.MarchingCubes = function(e, t, r, a) {
    XG.ImmediateRenderObject.call(this),
    this.materials = [t],
    this.boundingSphere.radius = 1,
    this.enableUvs = void 0 !== r ? r : !1,
    this.enableColors = void 0 !== a ? a : !1,
    this.init = function(e) {
        this.resolution = e,
        this.isolation = 80,
        this.size = e,
        this.size2 = this.size * this.size,
        this.size3 = this.size2 * this.size,
        this.halfsize = this.size / 2,
        this.delta = 2 / this.size,
        this.yd = this.size,
        this.zd = this.size2,
        this.field = new Float32Array(this.size3),
        this.normal_cache = new Float32Array(3 * this.size3),
        this.vlist = new Float32Array(36),
        this.nlist = new Float32Array(36),
        this.firstDraw = !0,
        this.maxCount = 4096,
        this.count = 0,
        this.hasPositions = !1,
        this.hasNormals = !1,
        this.hasColors = !1,
        this.hasUvs = !1,
        this.positionArray = new Float32Array(3 * this.maxCount),
        this.normalArray = new Float32Array(3 * this.maxCount),
        this.enableUvs && (this.uvArray = new Float32Array(2 * this.maxCount)),
        this.enableColors && (this.colorArray = new Float32Array(3 * this.maxCount))
    }
    ,
    this.lerp = function(e, t, r) {
        return e + (t - e) * r
    }
    ,
    this.VIntX = function(e, t, r, a, i, o, n, s, l, h) {
        var d = (i - l) / (h - l)
          , u = this.normal_cache;
        t[a] = o + d * this.delta,
        t[a + 1] = n,
        t[a + 2] = s,
        r[a] = this.lerp(u[e], u[e + 3], d),
        r[a + 1] = this.lerp(u[e + 1], u[e + 4], d),
        r[a + 2] = this.lerp(u[e + 2], u[e + 5], d)
    }
    ,
    this.VIntY = function(e, t, r, a, i, o, n, s, l, h) {
        var d = (i - l) / (h - l)
          , u = this.normal_cache;
        t[a] = o,
        t[a + 1] = n + d * this.delta,
        t[a + 2] = s;
        var c = e + 3 * this.yd;
        r[a] = this.lerp(u[e], u[c], d),
        r[a + 1] = this.lerp(u[e + 1], u[c + 1], d),
        r[a + 2] = this.lerp(u[e + 2], u[c + 2], d)
    }
    ,
    this.VIntZ = function(e, t, r, a, i, o, n, s, l, h) {
        var d = (i - l) / (h - l)
          , u = this.normal_cache;
        t[a] = o,
        t[a + 1] = n,
        t[a + 2] = s + d * this.delta;
        var c = e + 3 * this.zd;
        r[a] = this.lerp(u[e], u[c], d),
        r[a + 1] = this.lerp(u[e + 1], u[c + 1], d),
        r[a + 2] = this.lerp(u[e + 2], u[c + 2], d)
    }
    ,
    this.compNorm = function(e) {
        var t = 3 * e;
        0 === this.normal_cache[t] && (this.normal_cache[t] = this.field[e - 1] - this.field[e + 1],
        this.normal_cache[t + 1] = this.field[e - this.yd] - this.field[e + this.yd],
        this.normal_cache[t + 2] = this.field[e - this.zd] - this.field[e + this.zd])
    }
    ,
    this.polygonize = function(e, t, r, a, i, o) {
        var n = a + 1
          , s = a + this.yd
          , l = a + this.zd
          , h = n + this.yd
          , d = n + this.zd
          , u = a + this.yd + this.zd
          , c = n + this.yd + this.zd
          , f = 0
          , p = this.field[a]
          , m = this.field[n]
          , v = this.field[s]
          , g = this.field[h]
          , S = this.field[l]
          , x = this.field[d]
          , G = this.field[u]
          , M = this.field[c];
        i > p && (f |= 1),
        i > m && (f |= 2),
        i > v && (f |= 8),
        i > g && (f |= 4),
        i > S && (f |= 16),
        i > x && (f |= 32),
        i > G && (f |= 128),
        i > M && (f |= 64);
        var y = XG.edgeTable[f];
        if (0 === y)
            return 0;
        var w = this.delta
          , D = e + w
          , X = t + w
          , C = r + w;
        1 & y && (this.compNorm(a),
        this.compNorm(n),
        this.VIntX(3 * a, this.vlist, this.nlist, 0, i, e, t, r, p, m)),
        2 & y && (this.compNorm(n),
        this.compNorm(h),
        this.VIntY(3 * n, this.vlist, this.nlist, 3, i, D, t, r, m, g)),
        4 & y && (this.compNorm(s),
        this.compNorm(h),
        this.VIntX(3 * s, this.vlist, this.nlist, 6, i, e, X, r, v, g)),
        8 & y && (this.compNorm(a),
        this.compNorm(s),
        this.VIntY(3 * a, this.vlist, this.nlist, 9, i, e, t, r, p, v)),
        16 & y && (this.compNorm(l),
        this.compNorm(d),
        this.VIntX(3 * l, this.vlist, this.nlist, 12, i, e, t, C, S, x)),
        32 & y && (this.compNorm(d),
        this.compNorm(c),
        this.VIntY(3 * d, this.vlist, this.nlist, 15, i, D, t, C, x, M)),
        64 & y && (this.compNorm(u),
        this.compNorm(c),
        this.VIntX(3 * u, this.vlist, this.nlist, 18, i, e, X, C, G, M)),
        128 & y && (this.compNorm(l),
        this.compNorm(u),
        this.VIntY(3 * l, this.vlist, this.nlist, 21, i, e, t, C, S, G)),
        256 & y && (this.compNorm(a),
        this.compNorm(l),
        this.VIntZ(3 * a, this.vlist, this.nlist, 24, i, e, t, r, p, S)),
        512 & y && (this.compNorm(n),
        this.compNorm(d),
        this.VIntZ(3 * n, this.vlist, this.nlist, 27, i, D, t, r, m, x)),
        1024 & y && (this.compNorm(h),
        this.compNorm(c),
        this.VIntZ(3 * h, this.vlist, this.nlist, 30, i, D, X, r, g, M)),
        2048 & y && (this.compNorm(s),
        this.compNorm(u),
        this.VIntZ(3 * s, this.vlist, this.nlist, 33, i, e, X, r, v, G)),
        f <<= 4;
        for (var A, _, T, b = 0, P = 0; -1 != XG.triTable[f + P]; )
            A = f + P,
            _ = A + 1,
            T = A + 2,
            this.posnormtriv(this.vlist, this.nlist, 3 * XG.triTable[A], 3 * XG.triTable[_], 3 * XG.triTable[T], o),
            P += 3,
            b++;
        return b
    }
    ,
    this.posnormtriv = function(e, t, r, a, i, o) {
        var n = 3 * this.count;
        if (this.positionArray[n] = e[r],
        this.positionArray[n + 1] = e[r + 1],
        this.positionArray[n + 2] = e[r + 2],
        this.positionArray[n + 3] = e[a],
        this.positionArray[n + 4] = e[a + 1],
        this.positionArray[n + 5] = e[a + 2],
        this.positionArray[n + 6] = e[i],
        this.positionArray[n + 7] = e[i + 1],
        this.positionArray[n + 8] = e[i + 2],
        this.normalArray[n] = t[r],
        this.normalArray[n + 1] = t[r + 1],
        this.normalArray[n + 2] = t[r + 2],
        this.normalArray[n + 3] = t[a],
        this.normalArray[n + 4] = t[a + 1],
        this.normalArray[n + 5] = t[a + 2],
        this.normalArray[n + 6] = t[i],
        this.normalArray[n + 7] = t[i + 1],
        this.normalArray[n + 8] = t[i + 2],
        this.enableUvs) {
            var s = 2 * this.count;
            this.uvArray[s] = e[r],
            this.uvArray[s + 1] = e[r + 2],
            this.uvArray[s + 2] = e[a],
            this.uvArray[s + 3] = e[a + 2],
            this.uvArray[s + 4] = e[i],
            this.uvArray[s + 5] = e[i + 2]
        }
        this.enableColors && (this.colorArray[n] = e[r],
        this.colorArray[n + 1] = e[r + 1],
        this.colorArray[n + 2] = e[r + 2],
        this.colorArray[n + 3] = e[a],
        this.colorArray[n + 4] = e[a + 1],
        this.colorArray[n + 5] = e[a + 2],
        this.colorArray[n + 6] = e[i],
        this.colorArray[n + 7] = e[i + 1],
        this.colorArray[n + 8] = e[i + 2]),
        this.count += 3,
        this.count >= this.maxCount - 3 && (this.hasPositions = !0,
        this.hasNormals = !0,
        this.enableUvs && (this.hasUvs = !0),
        this.enableColors && (this.hasColors = !0),
        o(this))
    }
    ,
    this.begin = function() {
        this.count = 0,
        this.hasPositions = !1,
        this.hasNormals = !1,
        this.hasUvs = !1,
        this.hasColors = !1
    }
    ,
    this.end = function(e) {
        if (0 !== this.count) {
            for (var t = 3 * this.count; t < this.positionArray.length; t++)
                this.positionArray[t] = 0;
            this.hasPositions = !0,
            this.hasNormals = !0,
            this.enableUvs && (this.hasUvs = !0),
            this.enableColors && (this.hasColors = !0),
            e(this)
        }
    }
    ,
    this.addBall = function(e, t, r, a, i) {
        var o = this.size * Math.sqrt(a / i)
          , n = r * this.size
          , s = t * this.size
          , l = e * this.size
          , h = Math.floor(n - o);
        1 > h && (h = 1);
        var d = Math.floor(n + o);
        d > this.size - 1 && (d = this.size - 1);
        var u = Math.floor(s - o);
        1 > u && (u = 1);
        var c = Math.floor(s + o);
        c > this.size - 1 && (c = this.size - 1);
        var f = Math.floor(l - o);
        1 > f && (f = 1);
        var p = Math.floor(l + o);
        p > this.size - 1 && (p = this.size - 1);
        var m, v, g, S, x, G, M, y, w, D, X;
        for (g = h; d > g; g++)
            for (x = this.size2 * g,
            y = g / this.size - r,
            w = y * y,
            v = u; c > v; v++)
                for (S = x + this.size * v,
                M = v / this.size - t,
                D = M * M,
                m = f; p > m; m++)
                    G = m / this.size - e,
                    X = a / (1e-6 + G * G + D + w) - i,
                    X > 0 && (this.field[S + m] += X)
    }
    ,
    this.addPlaneX = function(e, t) {
        var r, a, i, o, n, s, l, h = this.size, d = this.yd, u = this.zd, c = this.field, f = h * Math.sqrt(e / t);
        for (f > h && (f = h),
        r = 0; f > r; r++)
            if (s = r / h,
            o = s * s,
            n = e / (1e-4 + o) - t,
            n > 0)
                for (a = 0; h > a; a++)
                    for (l = r + a * d,
                    i = 0; h > i; i++)
                        c[u * i + l] += n
    }
    ,
    this.addPlaneY = function(e, t) {
        var r, a, i, o, n, s, l, h, d = this.size, u = this.yd, c = this.zd, f = this.field, p = d * Math.sqrt(e / t);
        for (p > d && (p = d),
        a = 0; p > a; a++)
            if (s = a / d,
            o = s * s,
            n = e / (1e-4 + o) - t,
            n > 0)
                for (l = a * u,
                r = 0; d > r; r++)
                    for (h = l + r,
                    i = 0; d > i; i++)
                        f[c * i + h] += n
    }
    ,
    this.addPlaneZ = function(e, t) {
        var r, a, i, o, n, s, l, h, d = this.size, u = this.yd, c = this.zd, f = this.field, p = d * Math.sqrt(e / t);
        for (p > d && (p = d),
        i = 0; p > i; i++)
            if (s = i / d,
            o = s * s,
            n = e / (1e-4 + o) - t,
            n > 0)
                for (l = c * i,
                a = 0; d > a; a++)
                    for (h = l + a * u,
                    r = 0; d > r; r++)
                        f[h + r] += n
    }
    ,
    this.reset = function() {
        var e;
        for (e = 0; e < this.size3; e++)
            this.normal_cache[3 * e] = 0,
            this.field[e] = 0
    }
    ,
    this.render = function(e) {
        this.begin();
        var t, r, a, i, o, n, s, l, h, d = this.size - 2;
        for (i = 1; d > i; i++)
            for (h = this.size2 * i,
            s = (i - this.halfsize) / this.halfsize,
            a = 1; d > a; a++)
                for (l = h + this.size * a,
                n = (a - this.halfsize) / this.halfsize,
                r = 1; d > r; r++)
                    o = (r - this.halfsize) / this.halfsize,
                    t = l + r,
                    this.polygonize(o, n, s, t, this.isolation, e);
        this.end(e)
    }
    ,
    this.init(e)
},
XG.MarchingCubes.prototype = Object.create(XG.ImmediateRenderObject.prototype),
XG.edgeTable = new Int32Array([0, 265, 515, 778, 1030, 1295, 1541, 1804, 2060, 2309, 2575, 2822, 3082, 3331, 3593, 3840, 400, 153, 915, 666, 1430, 1183, 1941, 1692, 2460, 2197, 2975, 2710, 3482, 3219, 3993, 3728, 560, 825, 51, 314, 1590, 1855, 1077, 1340, 2620, 2869, 2111, 2358, 3642, 3891, 3129, 3376, 928, 681, 419, 170, 1958, 1711, 1445, 1196, 2988, 2725, 2479, 2214, 4010, 3747, 3497, 3232, 1120, 1385, 1635, 1898, 102, 367, 613, 876, 3180, 3429, 3695, 3942, 2154, 2403, 2665, 2912, 1520, 1273, 2035, 1786, 502, 255, 1013, 764, 3580, 3317, 4095, 3830, 2554, 2291, 3065, 2800, 1616, 1881, 1107, 1370, 598, 863, 85, 348, 3676, 3925, 3167, 3414, 2650, 2899, 2137, 2384, 1984, 1737, 1475, 1226, 966, 719, 453, 204, 4044, 3781, 3535, 3270, 3018, 2755, 2505, 2240, 2240, 2505, 2755, 3018, 3270, 3535, 3781, 4044, 204, 453, 719, 966, 1226, 1475, 1737, 1984, 2384, 2137, 2899, 2650, 3414, 3167, 3925, 3676, 348, 85, 863, 598, 1370, 1107, 1881, 1616, 2800, 3065, 2291, 2554, 3830, 4095, 3317, 3580, 764, 1013, 255, 502, 1786, 2035, 1273, 1520, 2912, 2665, 2403, 2154, 3942, 3695, 3429, 3180, 876, 613, 367, 102, 1898, 1635, 1385, 1120, 3232, 3497, 3747, 4010, 2214, 2479, 2725, 2988, 1196, 1445, 1711, 1958, 170, 419, 681, 928, 3376, 3129, 3891, 3642, 2358, 2111, 2869, 2620, 1340, 1077, 1855, 1590, 314, 51, 825, 560, 3728, 3993, 3219, 3482, 2710, 2975, 2197, 2460, 1692, 1941, 1183, 1430, 666, 915, 153, 400, 3840, 3593, 3331, 3082, 2822, 2575, 2309, 2060, 1804, 1541, 1295, 1030, 778, 515, 265, 0]),
XG.triTable = new Int32Array([-1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 0, 8, 3, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 0, 1, 9, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 1, 8, 3, 9, 8, 1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 1, 2, 10, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 0, 8, 3, 1, 2, 10, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 9, 2, 10, 0, 2, 9, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 2, 8, 3, 2, 10, 8, 10, 9, 8, -1, -1, -1, -1, -1, -1, -1, 3, 11, 2, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 0, 11, 2, 8, 11, 0, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 1, 9, 0, 2, 3, 11, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 1, 11, 2, 1, 9, 11, 9, 8, 11, -1, -1, -1, -1, -1, -1, -1, 3, 10, 1, 11, 10, 3, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 0, 10, 1, 0, 8, 10, 8, 11, 10, -1, -1, -1, -1, -1, -1, -1, 3, 9, 0, 3, 11, 9, 11, 10, 9, -1, -1, -1, -1, -1, -1, -1, 9, 8, 10, 10, 8, 11, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 4, 7, 8, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 4, 3, 0, 7, 3, 4, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 0, 1, 9, 8, 4, 7, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 4, 1, 9, 4, 7, 1, 7, 3, 1, -1, -1, -1, -1, -1, -1, -1, 1, 2, 10, 8, 4, 7, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 3, 4, 7, 3, 0, 4, 1, 2, 10, -1, -1, -1, -1, -1, -1, -1, 9, 2, 10, 9, 0, 2, 8, 4, 7, -1, -1, -1, -1, -1, -1, -1, 2, 10, 9, 2, 9, 7, 2, 7, 3, 7, 9, 4, -1, -1, -1, -1, 8, 4, 7, 3, 11, 2, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 11, 4, 7, 11, 2, 4, 2, 0, 4, -1, -1, -1, -1, -1, -1, -1, 9, 0, 1, 8, 4, 7, 2, 3, 11, -1, -1, -1, -1, -1, -1, -1, 4, 7, 11, 9, 4, 11, 9, 11, 2, 9, 2, 1, -1, -1, -1, -1, 3, 10, 1, 3, 11, 10, 7, 8, 4, -1, -1, -1, -1, -1, -1, -1, 1, 11, 10, 1, 4, 11, 1, 0, 4, 7, 11, 4, -1, -1, -1, -1, 4, 7, 8, 9, 0, 11, 9, 11, 10, 11, 0, 3, -1, -1, -1, -1, 4, 7, 11, 4, 11, 9, 9, 11, 10, -1, -1, -1, -1, -1, -1, -1, 9, 5, 4, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 9, 5, 4, 0, 8, 3, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 0, 5, 4, 1, 5, 0, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 8, 5, 4, 8, 3, 5, 3, 1, 5, -1, -1, -1, -1, -1, -1, -1, 1, 2, 10, 9, 5, 4, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 3, 0, 8, 1, 2, 10, 4, 9, 5, -1, -1, -1, -1, -1, -1, -1, 5, 2, 10, 5, 4, 2, 4, 0, 2, -1, -1, -1, -1, -1, -1, -1, 2, 10, 5, 3, 2, 5, 3, 5, 4, 3, 4, 8, -1, -1, -1, -1, 9, 5, 4, 2, 3, 11, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 0, 11, 2, 0, 8, 11, 4, 9, 5, -1, -1, -1, -1, -1, -1, -1, 0, 5, 4, 0, 1, 5, 2, 3, 11, -1, -1, -1, -1, -1, -1, -1, 2, 1, 5, 2, 5, 8, 2, 8, 11, 4, 8, 5, -1, -1, -1, -1, 10, 3, 11, 10, 1, 3, 9, 5, 4, -1, -1, -1, -1, -1, -1, -1, 4, 9, 5, 0, 8, 1, 8, 10, 1, 8, 11, 10, -1, -1, -1, -1, 5, 4, 0, 5, 0, 11, 5, 11, 10, 11, 0, 3, -1, -1, -1, -1, 5, 4, 8, 5, 8, 10, 10, 8, 11, -1, -1, -1, -1, -1, -1, -1, 9, 7, 8, 5, 7, 9, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 9, 3, 0, 9, 5, 3, 5, 7, 3, -1, -1, -1, -1, -1, -1, -1, 0, 7, 8, 0, 1, 7, 1, 5, 7, -1, -1, -1, -1, -1, -1, -1, 1, 5, 3, 3, 5, 7, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 9, 7, 8, 9, 5, 7, 10, 1, 2, -1, -1, -1, -1, -1, -1, -1, 10, 1, 2, 9, 5, 0, 5, 3, 0, 5, 7, 3, -1, -1, -1, -1, 8, 0, 2, 8, 2, 5, 8, 5, 7, 10, 5, 2, -1, -1, -1, -1, 2, 10, 5, 2, 5, 3, 3, 5, 7, -1, -1, -1, -1, -1, -1, -1, 7, 9, 5, 7, 8, 9, 3, 11, 2, -1, -1, -1, -1, -1, -1, -1, 9, 5, 7, 9, 7, 2, 9, 2, 0, 2, 7, 11, -1, -1, -1, -1, 2, 3, 11, 0, 1, 8, 1, 7, 8, 1, 5, 7, -1, -1, -1, -1, 11, 2, 1, 11, 1, 7, 7, 1, 5, -1, -1, -1, -1, -1, -1, -1, 9, 5, 8, 8, 5, 7, 10, 1, 3, 10, 3, 11, -1, -1, -1, -1, 5, 7, 0, 5, 0, 9, 7, 11, 0, 1, 0, 10, 11, 10, 0, -1, 11, 10, 0, 11, 0, 3, 10, 5, 0, 8, 0, 7, 5, 7, 0, -1, 11, 10, 5, 7, 11, 5, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 10, 6, 5, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 0, 8, 3, 5, 10, 6, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 9, 0, 1, 5, 10, 6, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 1, 8, 3, 1, 9, 8, 5, 10, 6, -1, -1, -1, -1, -1, -1, -1, 1, 6, 5, 2, 6, 1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 1, 6, 5, 1, 2, 6, 3, 0, 8, -1, -1, -1, -1, -1, -1, -1, 9, 6, 5, 9, 0, 6, 0, 2, 6, -1, -1, -1, -1, -1, -1, -1, 5, 9, 8, 5, 8, 2, 5, 2, 6, 3, 2, 8, -1, -1, -1, -1, 2, 3, 11, 10, 6, 5, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 11, 0, 8, 11, 2, 0, 10, 6, 5, -1, -1, -1, -1, -1, -1, -1, 0, 1, 9, 2, 3, 11, 5, 10, 6, -1, -1, -1, -1, -1, -1, -1, 5, 10, 6, 1, 9, 2, 9, 11, 2, 9, 8, 11, -1, -1, -1, -1, 6, 3, 11, 6, 5, 3, 5, 1, 3, -1, -1, -1, -1, -1, -1, -1, 0, 8, 11, 0, 11, 5, 0, 5, 1, 5, 11, 6, -1, -1, -1, -1, 3, 11, 6, 0, 3, 6, 0, 6, 5, 0, 5, 9, -1, -1, -1, -1, 6, 5, 9, 6, 9, 11, 11, 9, 8, -1, -1, -1, -1, -1, -1, -1, 5, 10, 6, 4, 7, 8, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 4, 3, 0, 4, 7, 3, 6, 5, 10, -1, -1, -1, -1, -1, -1, -1, 1, 9, 0, 5, 10, 6, 8, 4, 7, -1, -1, -1, -1, -1, -1, -1, 10, 6, 5, 1, 9, 7, 1, 7, 3, 7, 9, 4, -1, -1, -1, -1, 6, 1, 2, 6, 5, 1, 4, 7, 8, -1, -1, -1, -1, -1, -1, -1, 1, 2, 5, 5, 2, 6, 3, 0, 4, 3, 4, 7, -1, -1, -1, -1, 8, 4, 7, 9, 0, 5, 0, 6, 5, 0, 2, 6, -1, -1, -1, -1, 7, 3, 9, 7, 9, 4, 3, 2, 9, 5, 9, 6, 2, 6, 9, -1, 3, 11, 2, 7, 8, 4, 10, 6, 5, -1, -1, -1, -1, -1, -1, -1, 5, 10, 6, 4, 7, 2, 4, 2, 0, 2, 7, 11, -1, -1, -1, -1, 0, 1, 9, 4, 7, 8, 2, 3, 11, 5, 10, 6, -1, -1, -1, -1, 9, 2, 1, 9, 11, 2, 9, 4, 11, 7, 11, 4, 5, 10, 6, -1, 8, 4, 7, 3, 11, 5, 3, 5, 1, 5, 11, 6, -1, -1, -1, -1, 5, 1, 11, 5, 11, 6, 1, 0, 11, 7, 11, 4, 0, 4, 11, -1, 0, 5, 9, 0, 6, 5, 0, 3, 6, 11, 6, 3, 8, 4, 7, -1, 6, 5, 9, 6, 9, 11, 4, 7, 9, 7, 11, 9, -1, -1, -1, -1, 10, 4, 9, 6, 4, 10, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 4, 10, 6, 4, 9, 10, 0, 8, 3, -1, -1, -1, -1, -1, -1, -1, 10, 0, 1, 10, 6, 0, 6, 4, 0, -1, -1, -1, -1, -1, -1, -1, 8, 3, 1, 8, 1, 6, 8, 6, 4, 6, 1, 10, -1, -1, -1, -1, 1, 4, 9, 1, 2, 4, 2, 6, 4, -1, -1, -1, -1, -1, -1, -1, 3, 0, 8, 1, 2, 9, 2, 4, 9, 2, 6, 4, -1, -1, -1, -1, 0, 2, 4, 4, 2, 6, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 8, 3, 2, 8, 2, 4, 4, 2, 6, -1, -1, -1, -1, -1, -1, -1, 10, 4, 9, 10, 6, 4, 11, 2, 3, -1, -1, -1, -1, -1, -1, -1, 0, 8, 2, 2, 8, 11, 4, 9, 10, 4, 10, 6, -1, -1, -1, -1, 3, 11, 2, 0, 1, 6, 0, 6, 4, 6, 1, 10, -1, -1, -1, -1, 6, 4, 1, 6, 1, 10, 4, 8, 1, 2, 1, 11, 8, 11, 1, -1, 9, 6, 4, 9, 3, 6, 9, 1, 3, 11, 6, 3, -1, -1, -1, -1, 8, 11, 1, 8, 1, 0, 11, 6, 1, 9, 1, 4, 6, 4, 1, -1, 3, 11, 6, 3, 6, 0, 0, 6, 4, -1, -1, -1, -1, -1, -1, -1, 6, 4, 8, 11, 6, 8, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 7, 10, 6, 7, 8, 10, 8, 9, 10, -1, -1, -1, -1, -1, -1, -1, 0, 7, 3, 0, 10, 7, 0, 9, 10, 6, 7, 10, -1, -1, -1, -1, 10, 6, 7, 1, 10, 7, 1, 7, 8, 1, 8, 0, -1, -1, -1, -1, 10, 6, 7, 10, 7, 1, 1, 7, 3, -1, -1, -1, -1, -1, -1, -1, 1, 2, 6, 1, 6, 8, 1, 8, 9, 8, 6, 7, -1, -1, -1, -1, 2, 6, 9, 2, 9, 1, 6, 7, 9, 0, 9, 3, 7, 3, 9, -1, 7, 8, 0, 7, 0, 6, 6, 0, 2, -1, -1, -1, -1, -1, -1, -1, 7, 3, 2, 6, 7, 2, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 2, 3, 11, 10, 6, 8, 10, 8, 9, 8, 6, 7, -1, -1, -1, -1, 2, 0, 7, 2, 7, 11, 0, 9, 7, 6, 7, 10, 9, 10, 7, -1, 1, 8, 0, 1, 7, 8, 1, 10, 7, 6, 7, 10, 2, 3, 11, -1, 11, 2, 1, 11, 1, 7, 10, 6, 1, 6, 7, 1, -1, -1, -1, -1, 8, 9, 6, 8, 6, 7, 9, 1, 6, 11, 6, 3, 1, 3, 6, -1, 0, 9, 1, 11, 6, 7, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 7, 8, 0, 7, 0, 6, 3, 11, 0, 11, 6, 0, -1, -1, -1, -1, 7, 11, 6, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 7, 6, 11, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 3, 0, 8, 11, 7, 6, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 0, 1, 9, 11, 7, 6, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 8, 1, 9, 8, 3, 1, 11, 7, 6, -1, -1, -1, -1, -1, -1, -1, 10, 1, 2, 6, 11, 7, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 1, 2, 10, 3, 0, 8, 6, 11, 7, -1, -1, -1, -1, -1, -1, -1, 2, 9, 0, 2, 10, 9, 6, 11, 7, -1, -1, -1, -1, -1, -1, -1, 6, 11, 7, 2, 10, 3, 10, 8, 3, 10, 9, 8, -1, -1, -1, -1, 7, 2, 3, 6, 2, 7, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 7, 0, 8, 7, 6, 0, 6, 2, 0, -1, -1, -1, -1, -1, -1, -1, 2, 7, 6, 2, 3, 7, 0, 1, 9, -1, -1, -1, -1, -1, -1, -1, 1, 6, 2, 1, 8, 6, 1, 9, 8, 8, 7, 6, -1, -1, -1, -1, 10, 7, 6, 10, 1, 7, 1, 3, 7, -1, -1, -1, -1, -1, -1, -1, 10, 7, 6, 1, 7, 10, 1, 8, 7, 1, 0, 8, -1, -1, -1, -1, 0, 3, 7, 0, 7, 10, 0, 10, 9, 6, 10, 7, -1, -1, -1, -1, 7, 6, 10, 7, 10, 8, 8, 10, 9, -1, -1, -1, -1, -1, -1, -1, 6, 8, 4, 11, 8, 6, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 3, 6, 11, 3, 0, 6, 0, 4, 6, -1, -1, -1, -1, -1, -1, -1, 8, 6, 11, 8, 4, 6, 9, 0, 1, -1, -1, -1, -1, -1, -1, -1, 9, 4, 6, 9, 6, 3, 9, 3, 1, 11, 3, 6, -1, -1, -1, -1, 6, 8, 4, 6, 11, 8, 2, 10, 1, -1, -1, -1, -1, -1, -1, -1, 1, 2, 10, 3, 0, 11, 0, 6, 11, 0, 4, 6, -1, -1, -1, -1, 4, 11, 8, 4, 6, 11, 0, 2, 9, 2, 10, 9, -1, -1, -1, -1, 10, 9, 3, 10, 3, 2, 9, 4, 3, 11, 3, 6, 4, 6, 3, -1, 8, 2, 3, 8, 4, 2, 4, 6, 2, -1, -1, -1, -1, -1, -1, -1, 0, 4, 2, 4, 6, 2, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 1, 9, 0, 2, 3, 4, 2, 4, 6, 4, 3, 8, -1, -1, -1, -1, 1, 9, 4, 1, 4, 2, 2, 4, 6, -1, -1, -1, -1, -1, -1, -1, 8, 1, 3, 8, 6, 1, 8, 4, 6, 6, 10, 1, -1, -1, -1, -1, 10, 1, 0, 10, 0, 6, 6, 0, 4, -1, -1, -1, -1, -1, -1, -1, 4, 6, 3, 4, 3, 8, 6, 10, 3, 0, 3, 9, 10, 9, 3, -1, 10, 9, 4, 6, 10, 4, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 4, 9, 5, 7, 6, 11, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 0, 8, 3, 4, 9, 5, 11, 7, 6, -1, -1, -1, -1, -1, -1, -1, 5, 0, 1, 5, 4, 0, 7, 6, 11, -1, -1, -1, -1, -1, -1, -1, 11, 7, 6, 8, 3, 4, 3, 5, 4, 3, 1, 5, -1, -1, -1, -1, 9, 5, 4, 10, 1, 2, 7, 6, 11, -1, -1, -1, -1, -1, -1, -1, 6, 11, 7, 1, 2, 10, 0, 8, 3, 4, 9, 5, -1, -1, -1, -1, 7, 6, 11, 5, 4, 10, 4, 2, 10, 4, 0, 2, -1, -1, -1, -1, 3, 4, 8, 3, 5, 4, 3, 2, 5, 10, 5, 2, 11, 7, 6, -1, 7, 2, 3, 7, 6, 2, 5, 4, 9, -1, -1, -1, -1, -1, -1, -1, 9, 5, 4, 0, 8, 6, 0, 6, 2, 6, 8, 7, -1, -1, -1, -1, 3, 6, 2, 3, 7, 6, 1, 5, 0, 5, 4, 0, -1, -1, -1, -1, 6, 2, 8, 6, 8, 7, 2, 1, 8, 4, 8, 5, 1, 5, 8, -1, 9, 5, 4, 10, 1, 6, 1, 7, 6, 1, 3, 7, -1, -1, -1, -1, 1, 6, 10, 1, 7, 6, 1, 0, 7, 8, 7, 0, 9, 5, 4, -1, 4, 0, 10, 4, 10, 5, 0, 3, 10, 6, 10, 7, 3, 7, 10, -1, 7, 6, 10, 7, 10, 8, 5, 4, 10, 4, 8, 10, -1, -1, -1, -1, 6, 9, 5, 6, 11, 9, 11, 8, 9, -1, -1, -1, -1, -1, -1, -1, 3, 6, 11, 0, 6, 3, 0, 5, 6, 0, 9, 5, -1, -1, -1, -1, 0, 11, 8, 0, 5, 11, 0, 1, 5, 5, 6, 11, -1, -1, -1, -1, 6, 11, 3, 6, 3, 5, 5, 3, 1, -1, -1, -1, -1, -1, -1, -1, 1, 2, 10, 9, 5, 11, 9, 11, 8, 11, 5, 6, -1, -1, -1, -1, 0, 11, 3, 0, 6, 11, 0, 9, 6, 5, 6, 9, 1, 2, 10, -1, 11, 8, 5, 11, 5, 6, 8, 0, 5, 10, 5, 2, 0, 2, 5, -1, 6, 11, 3, 6, 3, 5, 2, 10, 3, 10, 5, 3, -1, -1, -1, -1, 5, 8, 9, 5, 2, 8, 5, 6, 2, 3, 8, 2, -1, -1, -1, -1, 9, 5, 6, 9, 6, 0, 0, 6, 2, -1, -1, -1, -1, -1, -1, -1, 1, 5, 8, 1, 8, 0, 5, 6, 8, 3, 8, 2, 6, 2, 8, -1, 1, 5, 6, 2, 1, 6, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 1, 3, 6, 1, 6, 10, 3, 8, 6, 5, 6, 9, 8, 9, 6, -1, 10, 1, 0, 10, 0, 6, 9, 5, 0, 5, 6, 0, -1, -1, -1, -1, 0, 3, 8, 5, 6, 10, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 10, 5, 6, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 11, 5, 10, 7, 5, 11, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 11, 5, 10, 11, 7, 5, 8, 3, 0, -1, -1, -1, -1, -1, -1, -1, 5, 11, 7, 5, 10, 11, 1, 9, 0, -1, -1, -1, -1, -1, -1, -1, 10, 7, 5, 10, 11, 7, 9, 8, 1, 8, 3, 1, -1, -1, -1, -1, 11, 1, 2, 11, 7, 1, 7, 5, 1, -1, -1, -1, -1, -1, -1, -1, 0, 8, 3, 1, 2, 7, 1, 7, 5, 7, 2, 11, -1, -1, -1, -1, 9, 7, 5, 9, 2, 7, 9, 0, 2, 2, 11, 7, -1, -1, -1, -1, 7, 5, 2, 7, 2, 11, 5, 9, 2, 3, 2, 8, 9, 8, 2, -1, 2, 5, 10, 2, 3, 5, 3, 7, 5, -1, -1, -1, -1, -1, -1, -1, 8, 2, 0, 8, 5, 2, 8, 7, 5, 10, 2, 5, -1, -1, -1, -1, 9, 0, 1, 5, 10, 3, 5, 3, 7, 3, 10, 2, -1, -1, -1, -1, 9, 8, 2, 9, 2, 1, 8, 7, 2, 10, 2, 5, 7, 5, 2, -1, 1, 3, 5, 3, 7, 5, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 0, 8, 7, 0, 7, 1, 1, 7, 5, -1, -1, -1, -1, -1, -1, -1, 9, 0, 3, 9, 3, 5, 5, 3, 7, -1, -1, -1, -1, -1, -1, -1, 9, 8, 7, 5, 9, 7, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 5, 8, 4, 5, 10, 8, 10, 11, 8, -1, -1, -1, -1, -1, -1, -1, 5, 0, 4, 5, 11, 0, 5, 10, 11, 11, 3, 0, -1, -1, -1, -1, 0, 1, 9, 8, 4, 10, 8, 10, 11, 10, 4, 5, -1, -1, -1, -1, 10, 11, 4, 10, 4, 5, 11, 3, 4, 9, 4, 1, 3, 1, 4, -1, 2, 5, 1, 2, 8, 5, 2, 11, 8, 4, 5, 8, -1, -1, -1, -1, 0, 4, 11, 0, 11, 3, 4, 5, 11, 2, 11, 1, 5, 1, 11, -1, 0, 2, 5, 0, 5, 9, 2, 11, 5, 4, 5, 8, 11, 8, 5, -1, 9, 4, 5, 2, 11, 3, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 2, 5, 10, 3, 5, 2, 3, 4, 5, 3, 8, 4, -1, -1, -1, -1, 5, 10, 2, 5, 2, 4, 4, 2, 0, -1, -1, -1, -1, -1, -1, -1, 3, 10, 2, 3, 5, 10, 3, 8, 5, 4, 5, 8, 0, 1, 9, -1, 5, 10, 2, 5, 2, 4, 1, 9, 2, 9, 4, 2, -1, -1, -1, -1, 8, 4, 5, 8, 5, 3, 3, 5, 1, -1, -1, -1, -1, -1, -1, -1, 0, 4, 5, 1, 0, 5, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 8, 4, 5, 8, 5, 3, 9, 0, 5, 0, 3, 5, -1, -1, -1, -1, 9, 4, 5, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 4, 11, 7, 4, 9, 11, 9, 10, 11, -1, -1, -1, -1, -1, -1, -1, 0, 8, 3, 4, 9, 7, 9, 11, 7, 9, 10, 11, -1, -1, -1, -1, 1, 10, 11, 1, 11, 4, 1, 4, 0, 7, 4, 11, -1, -1, -1, -1, 3, 1, 4, 3, 4, 8, 1, 10, 4, 7, 4, 11, 10, 11, 4, -1, 4, 11, 7, 9, 11, 4, 9, 2, 11, 9, 1, 2, -1, -1, -1, -1, 9, 7, 4, 9, 11, 7, 9, 1, 11, 2, 11, 1, 0, 8, 3, -1, 11, 7, 4, 11, 4, 2, 2, 4, 0, -1, -1, -1, -1, -1, -1, -1, 11, 7, 4, 11, 4, 2, 8, 3, 4, 3, 2, 4, -1, -1, -1, -1, 2, 9, 10, 2, 7, 9, 2, 3, 7, 7, 4, 9, -1, -1, -1, -1, 9, 10, 7, 9, 7, 4, 10, 2, 7, 8, 7, 0, 2, 0, 7, -1, 3, 7, 10, 3, 10, 2, 7, 4, 10, 1, 10, 0, 4, 0, 10, -1, 1, 10, 2, 8, 7, 4, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 4, 9, 1, 4, 1, 7, 7, 1, 3, -1, -1, -1, -1, -1, -1, -1, 4, 9, 1, 4, 1, 7, 0, 8, 1, 8, 7, 1, -1, -1, -1, -1, 4, 0, 3, 7, 4, 3, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 4, 8, 7, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 9, 10, 8, 10, 11, 8, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 3, 0, 9, 3, 9, 11, 11, 9, 10, -1, -1, -1, -1, -1, -1, -1, 0, 1, 10, 0, 10, 8, 8, 10, 11, -1, -1, -1, -1, -1, -1, -1, 3, 1, 10, 11, 3, 10, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 1, 2, 11, 1, 11, 9, 9, 11, 8, -1, -1, -1, -1, -1, -1, -1, 3, 0, 9, 3, 9, 11, 1, 2, 9, 2, 11, 9, -1, -1, -1, -1, 0, 2, 11, 8, 0, 11, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 3, 2, 11, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 2, 3, 8, 2, 8, 10, 10, 8, 9, -1, -1, -1, -1, -1, -1, -1, 9, 10, 2, 0, 9, 2, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 2, 3, 8, 2, 8, 10, 0, 1, 8, 1, 10, 8, -1, -1, -1, -1, 1, 10, 2, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 1, 3, 8, 9, 1, 8, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 0, 9, 1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 0, 3, 8, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1]),
XG.Camera = function() {
    XG.Node.call(this),
    this.matrixWorldInverse = new XG.Matrix4,
    this.projectionMatrix = new XG.Matrix4,
    this.projectionMatrixInverse = new XG.Matrix4
},
XG.Camera.prototype = Object.create(XG.Node.prototype),
XG.Camera.prototype.lookAt = function(e) {
    this.matrix.lookAt(this.position, e, this.up),
    this.rotationAutoUpdate === !0 && (this.useQuaternion === !1 ? this.rotation.setEulerFromRotationMatrix(this.matrix, this.eulerOrder) : this.quaternion.copy(this.matrix.decompose()[1]))
},
XG.Camera.prototype.clone = function(e) {
    return void 0 === e && (e = new XG.Camera),
    XG.Node.prototype.clone.call(this, e),
    e.matrixWorldInverse.copy(this.matrixWorldInverse),
    e.projectionMatrix.copy(this.projectionMatrix),
    e.projectionMatrixInverse.copy(this.projectionMatrixInverse),
    e
},
XG.OrthographicCamera = function(e, t, r, a, i, o) {
    XG.Camera.call(this),
    this.left = e,
    this.right = t,
    this.top = r,
    this.bottom = a,
    this.near = void 0 !== i ? i : .1,
    this.far = void 0 !== o ? o : 2e3,
    this.updateProjectionMatrix()
},
XG.OrthographicCamera.prototype = Object.create(XG.Camera.prototype),
XG.OrthographicCamera.prototype.updateProjectionMatrix = function() {
    this.projectionMatrix.makeOrthographic(this.left, this.right, this.top, this.bottom, this.near, this.far)
},
XG.OrthographicCamera.prototype.clone = function(e) {
    return void 0 === e && (e = new XG.OrthographicCamera),
    XG.Camera.prototype.clone.call(this, e),
    e.left = this.left,
    e.right = this.right,
    e.top = this.top,
    e.bottom = this.bottom,
    e.near = this.near,
    e.far = this.far,
    e
},
XG.PerspectiveCamera = function(e, t, r, a) {
    XG.Camera.call(this),
    this.fov = void 0 !== e ? e : 50,
    this.aspect = void 0 !== t ? t : 1,
    this.near = void 0 !== r ? r : .1,
    this.far = void 0 !== a ? a : 2e3,
    this.updateProjectionMatrix()
},
XG.PerspectiveCamera.prototype = Object.create(XG.Camera.prototype),
XG.PerspectiveCamera.prototype.updateProjectionMatrix = function() {
    this.projectionMatrix.makePerspective(this.fov, this.aspect, this.near, this.far)
},
XG.PerspectiveCamera.prototype.clone = function(e) {
    return void 0 === e && (e = new XG.PerspectiveCamera),
    XG.Camera.prototype.clone.call(this, e),
    e.fov = this.fov,
    e.aspect = this.aspect,
    e.near = this.near,
    e.far = this.far,
    e
},
XG.CubeCamera = function(e, t) {
    XG.Node.call(this);
    var r = 90
      , a = 1
      , i = new XG.PerspectiveCamera(r,a,e,t);
    i.up.set(0, -1, 0),
    i.lookAt(new XG.Vector3(1,0,0)),
    this.add(i);
    var o = new XG.PerspectiveCamera(r,a,e,t);
    o.up.set(0, -1, 0),
    o.lookAt(new XG.Vector3(-1,0,0)),
    this.add(o);
    var n = new XG.PerspectiveCamera(r,a,e,t);
    n.up.set(0, 0, 1),
    n.lookAt(new XG.Vector3(0,1,0)),
    this.add(n);
    var s = new XG.PerspectiveCamera(r,a,e,t);
    s.up.set(0, 0, -1),
    s.lookAt(new XG.Vector3(0,-1,0)),
    this.add(s);
    var l = new XG.PerspectiveCamera(r,a,e,t);
    l.up.set(0, -1, 0),
    l.lookAt(new XG.Vector3(0,0,1)),
    this.add(l);
    var h = new XG.PerspectiveCamera(r,a,e,t);
    h.up.set(0, -1, 0),
    h.lookAt(new XG.Vector3(0,0,-1)),
    this.add(h),
    this.px = i,
    this.nx = o,
    this.py = n,
    this.ny = s,
    this.pz = l,
    this.nz = h
},
XG.CubeCamera.prototype = Object.create(XG.Node.prototype),
XG.FirstPersonControls = function(e, t) {
    var r = this;
    this.element = t,
    this.enabled = !1,
    this.movementSpeed = 1,
    this.decaySpeed = 1,
    this.lookSpeed = .1,
    this.amplitude = .1,
    this.frequency = 2;
    var a = new XG.Node;
    a.add(e);
    var i = new XG.Node;
    i.add(a);
    var o = new XG.Node;
    o.add(i);
    var n = !1
      , s = !1
      , l = !1
      , h = !1
      , d = new XG.Vector3
      , u = 0
      , c = Math.PI / 2
      , f = function(e) {
        var t = .001;
        if (r.enabled !== !1) {
            var a = e.movementX || e.mozMovementX || e.webkitMovementX || 0
              , n = e.movementY || e.mozMovementY || e.webkitMovementY || 0;
            o.rotation.y -= a * r.lookSpeed * t,
            i.rotation.x -= n * r.lookSpeed * t,
            i.rotation.x = XG.Math.clamp(i.rotation.x, -c, c)
        }
    }
      , p = function(e) {
        switch (e.keyCode) {
        case 38:
        case 87:
            n = !0;
            break;
        case 37:
        case 65:
            l = !0;
            break;
        case 40:
        case 83:
            s = !0;
            break;
        case 39:
        case 68:
            h = !0
        }
    }
      , m = function(e) {
        switch (e.keyCode) {
        case 38:
        case 87:
            n = !1;
            break;
        case 37:
        case 65:
            l = !1;
            break;
        case 40:
        case 83:
            s = !1;
            break;
        case 39:
        case 68:
            h = !1
        }
    }
      , v = function() {
        r.enabled = document.pointerLockElement === r.element || document.mozPointerLockElement === r.element || document.webkitPointerLockElement === r.element ? !0 : !1
    };
    document.addEventListener("mousemove", f, !1),
    document.addEventListener("keydown", p, !1),
    document.addEventListener("keyup", m, !1),
    document.addEventListener("click", function() {
        var e = "pointerLockElement"in document || "mozPointerLockElement"in document || "webkitPointerLockElement"in document;
        if (!e)
            return void console.warn("Pointer lock not available");
        var t = r.element;
        t.requestPointerLock = t.requestPointerLock || t.mozRequestPointerLock || t.webkitRequestPointerLock;
        var a = /Firefox/i.test(navigator.userAgent);
        if (a) {
            var i = function() {
                (document.fullscreenElement === t || document.mozFullscreenElement === t || document.mozFullScreenElement === t) && (document.removeEventListener("fullscreenchange", i),
                document.removeEventListener("mozfullscreenchange", i),
                t.requestPointerLock())
            };
            document.addEventListener("fullscreenchange", i, !1),
            document.addEventListener("mozfullscreenchange", i, !1),
            t.requestFullscreen = t.requestFullscreen || t.mozRequestFullscreen || t.mozRequestFullScreen || t.webkitRequestFullscreen,
            t.requestFullscreen()
        } else
            t.requestPointerLock();
        document.addEventListener("pointerlockchange", v, !1),
        document.addEventListener("mozpointerlockchange", v, !1),
        document.addEventListener("webkitpointerlockchange", v, !1)
    }),
    this.getRoot = function() {
        return o
    }
    ,
    this.attachCamera = function(e) {
        a.add(e)
    }
    ,
    this.lookAt = function(e) {
        o.updateMatrixWorld(),
        o.lookAt(e),
        o.rotation.x = 0,
        o.rotation.z = 0,
        o.rotation.y *= -1
    }
    ,
    this.update = function(e) {
        if (u += e,
        r.enabled !== !1) {
            var t = r.movementSpeed
              , i = r.decaySpeed;
            d.x += -d.x * i * e,
            d.z += -d.z * i * e;
            var c = Math.sqrt(d.x * d.x + d.z * d.z);
            a.position.y = c * r.amplitude * Math.sin(u * r.frequency),
            n && (d.z -= t * e),
            s && (d.z += t * e),
            l && (d.x -= t * e),
            h && (d.x += t * e),
            o.translateX(d.x),
            o.translateY(d.y),
            o.translateZ(d.z)
        }
    }
},
XG.RenderTarget = function(e, t, r) {
    this.id = XG.TextureIdCount++,
    this.width = e,
    this.height = t,
    r = r || {},
    this.wrapS = void 0 !== r.wrapS ? r.wrapS : XG.ClampToEdgeWrapping,
    this.wrapT = void 0 !== r.wrapT ? r.wrapT : XG.ClampToEdgeWrapping,
    this.magFilter = void 0 !== r.magFilter ? r.magFilter : XG.LinearFilter,
    this.minFilter = void 0 !== r.minFilter ? r.minFilter : XG.LinearMipMapLinearFilter,
    this.anisotropy = void 0 !== r.anisotropy ? r.anisotropy : 1,
    this.offset = new XG.Vector2(0,0),
    this.repeat = new XG.Vector2(1,1),
    this.format = void 0 !== r.format ? r.format : XG.RGBAFormat,
    this.type = void 0 !== r.type ? r.type : XG.UnsignedByteType,
    this.depthBuffer = void 0 !== r.depthBuffer ? r.depthBuffer : !0,
    this.stencilBuffer = void 0 !== r.stencilBuffer ? r.stencilBuffer : !0,
    this.mipmapCount = 0,
    this.generateMipmaps = !0,
    this.shareDepthFrom = null,
    this.useDepthTexture = void 0 !== r.useDepthTexture ? r.useDepthTexture : !1,
    this.depthTextureType = void 0 !== r.depthTextureType ? r.depthTextureType : XG.UnsignedIntType,
    this.depthTexture = null,
    this.useColorTexture = void 0 !== r.useColorTexture ? r.useColorTexture : !0,
    this.needsUpdate = !0,
    this.onUpdate = null
},
XG.RenderTarget.prototype.setSize = function(e, t) {
    this.width = e,
    this.height = t,
    this.needsUpdate = !0
},
XG.RenderTarget.prototype.clone = function() {
    var e = new XG.RenderTarget(this.width,this.height);
    return e.wrapS = this.wrapS,
    e.wrapT = this.wrapT,
    e.magFilter = this.magFilter,
    e.minFilter = this.minFilter,
    e.anisotropy = this.anisotropy,
    e.offset.copy(this.offset),
    e.repeat.copy(this.repeat),
    e.format = this.format,
    e.type = this.type,
    e.depthBuffer = this.depthBuffer,
    e.stencilBuffer = this.stencilBuffer,
    e.mipmapCount = this.mipmapCount,
    e.generateMipmaps = this.generateMipmaps,
    e.shareDepthFrom = this.shareDepthFrom,
    e.useDepthTexture = this.useDepthTexture,
    e.depthTextureType = this.depthTextureType,
    e.depthTexture = this.depthTexture,
    e.useColorTexture = this.useColorTexture,
    e
},
XG.RenderTargetCube = function(e, t, r) {
    XG.RenderTarget.call(this, e, t, r),
    this.activeCubeFace = 0
},
XG.RenderTargetCube.prototype = Object.create(XG.RenderTarget.prototype),
XG.RenderTargetArray = function(e, t, r, a, i) {
    i = i || {},
    this.width = e,
    this.height = t,
    this.colorTexture = [],
    this.depthTexture = null;
    for (var o = 0; r > o; o++)
        this.colorTexture.push(new XG.RenderTarget(e,t,i));
    a && (this.depthTexture = new XG.RenderTarget(e,t,{
        magFilter: XG.LinearFilter,
        minFilter: XG.LinearFilter
    })),
    this.depthBuffer = void 0 !== i.depthBuffer ? i.depthBuffer : !0,
    this.stencilBuffer = void 0 !== i.stencilBuffer ? i.stencilBuffer : !0,
    this.generateMipmaps = !0,
    this.needsUpdate = !0,
    this.onUpdate = null
},
XG.RenderTargetArray.prototype.clone = function() {
    for (var e = new XG.RenderTargetArray(this.width,this.height), t = this.colorTexture.length, r = 0; t > r; r++)
        e.colorTexture.push(this.colorTexture[r].clone());
    return this.depthTexture && (e.depthTexture = this.depthTexture.clone()),
    e.generateMipmaps = this.generateMipmaps,
    e.depthBuffer = this.depthBuffer,
    e.stencilBuffer = this.stencilBuffer,
    e
},
XG.RenderTargetArray.prototype.setSize = function(e, t) {
    this.width = e,
    this.height = t;
    for (var r = this.colorTexture.length, a = 0; r > a; a++)
        this.colorTexture[a].setSize(e, t);
    this.depthTexture && this.depthTexture.setSize(e, t),
    this.needsUpdate = !0
},
XG.AtmosphericFog = function(e, t, r) {
    this.name = "",
    this.color = new XG.Color(e),
    this.start = void 0 !== t ? t : 100,
    this.strength = void 0 !== r ? r : .1
},
XG.AtmosphericFog.prototype.clone = function() {
    return new XG.AtmosphericFog(this.color.getHex(),this.start,this.strength)
},
XG.LinearFog = function(e, t, r) {
    this.name = "",
    this.color = new XG.Color(e),
    this.near = void 0 !== t ? t : 1,
    this.far = void 0 !== r ? r : 1e3
},
XG.LinearFog.prototype.clone = function() {
    return new XG.LinearFog(this.color.getHex(),this.near,this.far)
},
XG.ExponentialFog = function(e, t) {
    this.name = "",
    this.color = new XG.Color(e),
    this.density = void 0 !== t ? t : 25e-5
},
XG.ExponentialFog.prototype.clone = function() {
    return new XG.ExponentialFog(this.color.getHex(),this.density)
},
XG.HeightFog = function(e) {
    e = e || {},
    this.name = "",
    this.height = void 0 !== e.height ? e.height : -15,
    this.visibilityDistance = void 0 !== e.visibilityDistance ? e.visibilityDistance : 50,
    this.fadeSpeed = void 0 !== e.fadeSpeed ? e.fadeSpeed : .15,
    this.shallowDepthColor = void 0 !== e.shallowDepthColor ? e.shallowDepthColor : (new XG.Color).setRGB(.0078, .5176, .7),
    this.deepDepthColor = void 0 !== e.deepDepthColor ? e.deepDepthColor : (new XG.Color).setRGB(.0039, .00196, .145),
    this.rgbExtinctionDistance = void 0 !== e.rgbExtinctionDistance ? e.rgbExtinctionDistance : new XG.Vector3(7,30,40)
},
XG.HeightFog.prototype.clone = function() {
    var e = new XG.HeightFog;
    return e.height = this.height,
    e.visibilityDistance = this.visibilityDistance,
    e.fadeSpeed = this.fadeSpeed,
    e.shallowDepthColor.copy(this.shallowDepthColor),
    e.deepDepthColor.copy(this.deepDepthColor),
    e.rgbExtinctionDistance.copy(this.rgbExtinctionDistance),
    e
}