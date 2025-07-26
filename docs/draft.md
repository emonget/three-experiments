# Splitting

See how `xg.rgba.js` could be broken down in several modules.
Create task for each module split so that each task can performed independently and in parallel (so that each task could run in separate AI conversation)
Make it todo like friendly list so that each task completion can be tracked.


# Decommissioning

## Questions
- is XG a fork of existing `three.js`version?

## XG vs Three modules/components analysis

- renderer:  `XG.DeferredRenderer` vs `THREE.WebGLRenderer`
- geometry: XG format vs modern `BufferGeometry` format.
- physics: `XG.PhysicsSimulation` wrapper from `xg.split.physim.js` dependency  vs raw `ammo.js`
- loaders: replace custom `XG.CTMLoader` and `XG.ImageUtils.loadCRNTexture` with modern, official `three.js` loaders.
- postprocessing: `SAOPass`, `SSAOPass` (ambiant occlusion), `BokehPass` (depth-of-field).
- skybox

## Strategy proposal

- Make an exhaustive listing of all functions, variables, modules found and output it to `modules.md`
It should be exact representation of XG lib, like a skeleton of original xg lib with same structure, prototype, variable, functions the only difference being it has empty implementation
- Build a wrapper around XG lib splitted modules, `xg.wrapper.js` it should have the exact same structure, prototype, variable, functions than original lib the only difference being it has empty implementation and just link to corresponding method in original lib.
- For each method of XG lib, add log so that calls within XG lib can traced and shows which part of the lib is being used

## Partial decomissioning

**Partial XG replacement**, hybrid mode. 

- Try to pinpoint the likely `three.js` version `XG` was forked from (estimated r49-r60): look at XG build date (december 2015), analyse code from `xg.split.*.js` files
- start removing part of original XG lib with `three`equivalents. perform a global find-and-replace for all standard `XG` objects to their `THREE` equivalents (e.g., `XG.Vector3` -> `THREE.Vector3`, `XG.Matrix4` -> `THREE.Matrix4`)
- isolates the essential custom `XG` modules that provide the unique deferred rendering features.

## Full decomissioning
**full XG replacement**
- Replace the remaining custom `XG` components with modern `three.js` equivalents to complete the migration.
