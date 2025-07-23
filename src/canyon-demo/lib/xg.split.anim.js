/* eslint-disable */
import {XG} from "./XG.mod";
console.log("XG.split.base");
export {};

XG.Animation = function(e, t) {
    this.id = XG.AnimationIdCount++,
    this.root = e,
    this.data = t,
    this.hierarchy = [],
    this.boneIndexMap = {};
    for (var r = 0; r < e.bones.length; r++) {
        var a = e.bones[r];
        this.hierarchy.push(a),
        this.boneIndexMap[a.name] = r
    }
    this.initData(t),
    this.currentTime = 0,
    this.timeScale = 1,
    this.weight = 1,
    this.direction = 1,
    this.directionBackwards = !1,
    this.isPlaying = !1,
    this.isPaused = !0,
    this.loop = !0
},
XG.Animation.prototype.play = function(e, t) {
    if (this.isPlaying === !1) {
        this.isPlaying = !0,
        this.loop = void 0 !== e ? e : !0,
        this.currentTime = void 0 !== t ? t : 0;
        var r, a, i = this.hierarchy.length;
        for (r = 0; i > r; r++) {
            a = this.hierarchy[r],
            a.useQuaternion = !0,
            a.matrixAutoUpdate = !0,
            void 0 === a.animationCache && (a.animationCache = {});
            var o;
            void 0 === a.animationCache[this.id] ? (a.animationCache[this.id] = {},
            o = a.animationCache[this.id],
            o.prevKey = {
                pos: 0,
                rot: 0,
                scl: 0
            },
            o.nextKey = {
                pos: 0,
                rot: 0,
                scl: 0
            },
            o.originalMatrix = a instanceof XG.Bone ? a.skinMatrix : a.matrix,
            o.oldMatrix = new XG.Matrix4) : o = a.animationCache[this.id];
            var n = o.prevKey
              , s = o.nextKey;
            n.pos = this.data.hierarchy[r].keys[0],
            n.rot = this.data.hierarchy[r].keys[0],
            n.scl = this.data.hierarchy[r].keys[0],
            this.directionBackwards ? (s.pos = this.getPrevKeyWith("pos", r, -1),
            s.rot = this.getPrevKeyWith("rot", r, -1),
            s.scl = this.getPrevKeyWith("scl", r, -1)) : (s.pos = this.getNextKeyWith("pos", r, 1),
            s.rot = this.getNextKeyWith("rot", r, 1),
            s.scl = this.getNextKeyWith("scl", r, 1))
        }
        this.update(0)
    }
    this.isPaused = !1
},
XG.Animation.prototype.setWeight = function(e) {
    this.weight = e
},
XG.Animation.prototype.setDirectionForward = function() {
    this.direction = 1,
    this.directionBackwards = !1
},
XG.Animation.prototype.setDirectionBackward = function() {
    this.direction = -1,
    this.directionBackwards = !0
},
XG.Animation.prototype.pause = function() {
    this.isPaused = !this.isPaused
},
XG.Animation.prototype.stop = function() {
    this.isPlaying = !1,
    this.isPaused = !1
},
XG.Animation.prototype.update = function(e) {
    if (this.isPlaying !== !1) {
        var t, r, a, i, o, n, s, l, h, d, u, c, f = ["pos", "rot", "scl"], p = this.currentTime + e * this.timeScale * this.direction, m = p % this.data.length;
        this.directionBackwards && 0 > m && (m += this.data.length);
        var v = m;
        this.currentTime = m;
        for (var g = 0, S = this.hierarchy.length; S > g; g++) {
            l = this.hierarchy[g],
            h = l.animationCache[this.id],
            l.matrixAutoUpdate = !1,
            l.firstAnimationFlag || h.oldMatrix.copy(l.matrix);
            for (var x = 0; 3 > x; x++) {
                if (t = f[x],
                n = h.prevKey[t],
                s = h.nextKey[t],
                this.directionBackwards) {
                    if (s.time > p) {
                        if (v > p) {
                            if (!this.loop)
                                return void this.stop();
                            var G = this.data.hierarchy[g].keys;
                            for (n = this.data.hierarchy[g].keys[G.length - 1],
                            s = this.getPrevKeyWith(t, g, -1); s.time > v; )
                                n = s,
                                s = this.getPrevKeyWith(t, g, s.index - 1)
                        } else
                            do
                                n = s,
                                s = this.getPrevKeyWith(t, g, s.index - 1);
                            while (s.time > v);
                        h.prevKey[t] = n,
                        h.nextKey[t] = s
                    }
                    r = (n.time - v) / (n.time - s.time)
                } else {
                    if (s.time <= p) {
                        if (p > v) {
                            if (!this.loop)
                                return void this.stop();
                            for (n = this.data.hierarchy[g].keys[0],
                            s = this.getNextKeyWith(t, g, 1); s.time < v; )
                                n = s,
                                s = this.getNextKeyWith(t, g, s.index + 1)
                        } else
                            do
                                n = s,
                                s = this.getNextKeyWith(t, g, s.index + 1);
                            while (s.time < v);
                        h.prevKey[t] = n,
                        h.nextKey[t] = s
                    }
                    r = (v - n.time) / (s.time - n.time)
                }
                i = n[t],
                o = s[t],
                (0 > r || r > 1) && (console.log("XG.Animation.update: Warning! Scale out of bounds:" + r + " on bone " + g),
                r = 0 > r ? 0 : 1),
                "pos" === t ? (a = l.position,
                d = i[0] + (o[0] - i[0]) * r,
                u = i[1] + (o[1] - i[1]) * r,
                c = i[2] + (o[2] - i[2]) * r,
                a.set(d, u, c)) : "rot" === t ? XG.Quaternion.slerp(i, o, l.quaternion, r) : "scl" === t && (a = l.scale,
                d = i[0] + (o[0] - i[0]) * r,
                u = i[1] + (o[1] - i[1]) * r,
                c = i[2] + (o[2] - i[2]) * r,
                a.set(d, u, c))
            }
            l.updateMatrix(),
            l.matrix.multiplyScalar(this.weight),
            l.firstAnimationFlag || l.matrix.addSelf(h.oldMatrix),
            l.firstAnimationFlag = !1
        }
    }
},
XG.Animation.prototype.getNextKeyWith = function(e, t, r) {
    var a = this.data.hierarchy[t].keys;
    for (r %= a.length; r < a.length; r++)
        if (void 0 !== a[r][e])
            return a[r];
    return this.data.hierarchy[t].keys[0]
},
XG.Animation.prototype.getPrevKeyWith = function(e, t, r) {
    var a = this.data.hierarchy[t].keys;
    for (r = r >= 0 ? r : r + a.length; r >= 0; r--)
        if (void 0 !== a[r][e])
            return a[r];
    return this.data.hierarchy[t].keys[a.length - 1]
},
XG.Animation.prototype.initData = function(e) {
    if (e.initialized !== !0) {
        for (var t = e.hierarchy, r = 0; r < t.length; r++) {
            for (var a = t[r], i = 0; i < a.keys.length; i++)
                if (a.keys[i].time < 0 && (a.keys[i].time = 0),
                void 0 !== a.keys[i].rot && !(a.keys[i].rot instanceof XG.Quaternion)) {
                    var o = a.keys[i].rot;
                    a.keys[i].rot = new XG.Quaternion(o[0],o[1],o[2],o[3])
                }
            for (var i = 1; i < a.keys.length; i++)
                a.keys[i].time === a.keys[i - 1].time && (a.keys.splice(i, 1),
                i--);
            for (var i = 0; i < a.keys.length; i++)
                a.keys[i].index = i
        }
        e.initialized = !0
    }
},
XG.Animation.prototype.findRoot = function() {
    for (var e, t = this.data.hierarchy, r = 0, a = t.length; a > r; r++) {
        var i = t[r];
        if (-1 === i.parent) {
            e = i;
            break
        }
    }
    return e
},
XG.Animation.prototype.offsetPositionKeysForBone = function(e, t) {
    for (var r = this.boneIndexMap[e], a = this.data.hierarchy[r].keys, i = 0, o = a.length; o > i; i++) {
        var n = a[i]
          , s = n.pos;
        void 0 !== s && (s[0] += t.x,
        s[1] += t.y,
        s[2] += t.z)
    }
},
XG.Animation.prototype.offsetRotationKeysForBone = function(e, t) {
    for (var r = this.boneIndexMap[e], a = this.data.hierarchy[r].keys, i = 0, o = a.length; o > i; i++) {
        var n = a[i]
          , s = n.rot;
        void 0 !== s && s.multiplySelf(t)
    }
},
XG.Animation.prototype.setKeysComponentValue = function(e, t, r, a) {
    for (var i = 0, o = e.keys.length; o > i; i++) {
        var n = e.keys[i];
        n[t] && (n[t][r] = a)
    }
},
XG.Animation.prototype.copyKeysToBoneRange = function(e, t, r) {
    for (var a = this.data.hierarchy, i = e.data.hierarchy, o = t; r > o; o++)
        for (var n = i[o], s = a[o], l = 0, h = n.keys.length; h > l; l++) {
            var d = n.keys[l];
            s.keys[l] = d
        }
},
XG.AnimationIdCount = 0