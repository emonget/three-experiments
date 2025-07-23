# cars-canyon old demo remastering
## Purpose
This project aims to port original [demo](public/animation_physics_level.html) which was using custom version of `three.js` library called `XG` to an official version of `three.js` .
The last version of `three` that was identified as the closest to `XG` was `0.93`. After that the code diverged too much between two libraries with some critical feature like deferred renderer being removed in more recent versions of threejs.

- first step would be trying to use official outdated three.js version `0.93`
- from there it will be easier to move to more recent version

## Current state

3 versions are currently supported:
- [original version](public/animation_physics_level.html) at [/animation_physics_level.html](http://localhost:5173/animation_physics_level.html)
- `refactored version`: using same engine code as original but refactored to be splitted in several files [lib directory](src/canyon-demo/lib/) at [/?version=refactored](http://localhost:5174/?version=refactored)
- `patched version`:based on same files as the refactored version, but with live patching applied at runtime to attempt to switch from custom XG renderer to three renderer at [/](http://localhost:5174/)
