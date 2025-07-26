/* eslint-disable */
import {XG} from "./XG.mod";
console.log("XG.split.removed");
export {};

XG.Clock = function(e) {
    this.autoStart = void 0 !== e ? e : !0,
    this.startTime = 0,
    this.oldTime = 0,
    this.elapsedTime = 0,
    this.running = !1
},
XG.Clock.prototype.start = function() {
    this.startTime = Date.now(),
    this.oldTime = this.startTime,
    this.running = !0
},
XG.Clock.prototype.stop = function() {
    this.getElapsedTime(),
    this.running = !1
},
XG.Clock.prototype.getElapsedTime = function() {
    return this.getDelta(),
    this.elapsedTime
},
XG.Clock.prototype.getDelta = function() {
    var e = 0;
    if (this.autoStart && !this.running && this.start(),
    this.running) {
        var t = Date.now();
        e = .001 * (t - this.oldTime),
        this.oldTime = t,
        this.elapsedTime += e
    }
    return e
}