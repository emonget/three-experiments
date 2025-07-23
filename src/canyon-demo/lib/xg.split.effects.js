/* eslint-disable */
import {XG} from "./XG.mod";
console.log("XG.split.effects");
export {};

XG.EffectComposer = function(e, t) {
    if (e ? e instanceof XG.DeferredRenderer && console.warn("XG.EffectComposer: passed deferred renderer parameter, probably not what you intended") : console.warn("XG.EffectComposer: undefined renderer"),
    this.renderer = e,
    void 0 === t) {
        var r = window.innerWidth || 1
          , a = window.innerHeight || 1
          , i = {
            minFilter: XG.LinearFilter,
            magFilter: XG.LinearFilter,
            format: XG.RGBAFormat,
            stencilBuffer: !1
        };
        t = new XG.RenderTarget(r,a,i)
    }
    this.renderTarget1 = t,
    this.renderTarget2 = t.clone(),
    this.writeBuffer = this.renderTarget1,
    this.readBuffer = this.renderTarget2,
    this.passes = [],
    this.copyPass = new XG.ShaderPass(XG.CopyShader)
}
,
XG.EffectComposer.prototype = {
    swapBuffers: function() {
        var e = this.readBuffer;
        this.readBuffer = this.writeBuffer,
        this.writeBuffer = e
    },
    addPass: function(e) {
        this.passes.push(e)
    },
    insertPass: function(e, t) {
        this.passes.splice(t, 0, e)
    },
    render: function(e) {
        this.writeBuffer = this.renderTarget1,
        this.readBuffer = this.renderTarget2;
        var t, r, a = !1, i = this.passes.length;
        for (r = 0; i > r; r++)
            if (t = this.passes[r],
            t.enabled) {
                if (t.render(this.renderer, this.writeBuffer, this.readBuffer, e, a),
                t.needsSwap) {
                    if (a) {
                        var o = this.renderer.context;
                        o.stencilFunc(o.NOTEQUAL, 1, 4294967295),
                        this.copyPass.render(this.renderer, this.writeBuffer, this.readBuffer, e),
                        o.stencilFunc(o.EQUAL, 1, 4294967295)
                    }
                    this.swapBuffers()
                }
                t instanceof XG.MaskPass ? a = !0 : t instanceof XG.ClearMaskPass && (a = !1)
            }
    },
    setSize: function(e, t) {
        this.renderTarget1.setSize(e, t),
        this.renderTarget2.setSize(e, t)
    }
},
XG.EffectComposer.camera = new XG.OrthographicCamera(-1,1,1,-1,0,1),
XG.EffectComposer.quad = new XG.Mesh(new XG.TriangleGeometry([[-1, -3, 0], [3, 1, 0], [-1, 1, 0]],[[0, -1], [2, 1], [0, 1]]),null),
XG.EffectComposer.scene = new XG.Scene,
XG.EffectComposer.scene.add(XG.EffectComposer.quad)