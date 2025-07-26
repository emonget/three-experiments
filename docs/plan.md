# Tasks

## xg lib splitting

- [x] unminify original [xg.min.rgba.js](/public/js/xg.min.rgba.js) to `xg.rgba.js` file
- [x] make new version of [original demo](/public/demo_original.html) to use that new lib version and insure it is functionnal
- [x] split monolitic XG lib as several modules
- [x] make new [demo split version](/public/demo_split.html) using [splitted lib](/public/split/) and insure it is identical to the original
- 

## demo refactoring 
- [ ] refactor [demo](/public/demo_split.html) as TS and react files.


## xg lib analysis
- [ ] make an exhaustive listing of all functions, variables found per module
- [ ] list dependancies between different modules
- [ ] identify which functions could be isolated in separate files (e.g. with no dependancies towards others), which one could be replaced by `three` equivalent  

## xg lib decomissioning

- [ ]  see if possible to make live switching between XG renderer, and THREE renderer
- [ ]  outlines the strategy for migrating the `public/animation_physics_level_3.html` demo from the custom `XG` library to a standard, modern version of `three.js`.

# Deprecated
## From previous attempt at decomissionning
- [x] port missing lib UTF8Loader, CTMLoader
- [ ] improve daylight spotlight shadows 
- [ ] port all lights: probes, ambient, sky
- [ ] port cars + physics

**Bugs**
- [x] light toggling
- [x] cam switch
- [] investigate strange terrain geometries
- [] UI glitches