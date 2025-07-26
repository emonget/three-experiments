/**
 * XG lib patcher (ported from http://alteredqualia.com/xg)
 */

import * as THREE from "three";
import { CTM } from "./ctm";
export let XG: any = { VERSION: "0" };

// hack to support old version of threejs => TODO remove later
// create a mutable copy for legacy scripts
(window as any).THREE = { ...THREE };
(window as any).CTM = CTM;

export const loadExtLibs = async ()=>{
    await import('three/examples/js/shaders/CopyShader.js');
    await import('three/examples/js/shaders/FXAAShader.js');
    await import('three/examples/js/postprocessing/EffectComposer');
    await import('three/examples/js/postprocessing/RenderPass.js');
    await import('three/examples/js/postprocessing/ShaderPass.js');
    await import('three/examples/js/renderers/WebGLDeferredRenderer');
    await import('three/examples/js/loaders/UTF8Loader.js');
    await import('three/examples/js/loaders/MTLLoader.js');
    await import('three/examples/js/loaders/ctm/CTMLoader.js');
    await import('three/examples/js/math/ColorConverter');
    await import('three/examples/js/controls/FlyControls');
    // await import('three/examples/js/loaders/ctm/lzma.js');
    // await import('three/examples/js/loaders/ctm/ctm.js');
}
    
// dynamic patching (at run time)
export const patchLibXG = async () => {
    // await import('three/examples/js/loaders/ctm/CTMLoader.js');
    const ImageUtils = XG.ImageUtils;
    // inject THREE in XG => classes substitution 
    XG = { ...XG, ...THREE, ImageUtils };    
    // Bind extra classes to XG
    // DeferredRenderer
    XG.DeferredRenderer = (window as any).THREE.WebGLDeferredRenderer;
    XG.DeferredRenderer.prototype = (window as any).THREE.WebGLDeferredRenderer.prototype;
    // UTF8Loader
    XG.UTF8Loader = (window as any).THREE.UTF8Loader;
    XG.UTF8Loader.prototype = (window as any).THREE.UTF8Loader.prototype;
    // CTMLoader
    XG.CTMLoader = (window as any).THREE.CTMLoader;
    XG.CTMLoader.prototype = (window as any).THREE.CTMLoader.prototype;
    // XG.Loader.prototype.createMaterial = (matDef, basepath) => XG.patch.createMaterial(matDef, basepath, "dummy");
    // XG.CTMLoader.prototype.loadParts = (url, callback, parameters) => XG.patch.loadParts(url, callback, parameters)
    // XG.Loader.prototype.createMaterial = (matDef, basepath) => XG.patch.createMaterial(matDef, basepath, "dummy");
    // XG.CTMLoader.prototype.loadParts = (url, callback, parameters) => {
    //     console.log("XG.CTMLoader.prototype.loadParts");
    //     (window as any).THREE.CTMLoader.prototype.loadParts(url, callback, parameters);
    // };
    // console.log((window as any).CTM);
    XG.ColorConverter = (window as any).THREE.ColorConverter;
    await import('./three.patch.ctmloader');
    // Done patching
    XG.patched = true;
    console.log("XG lib patched");
}
