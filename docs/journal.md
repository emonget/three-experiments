# Changes log
> 26/07/2025: project restart
- recycled previous project from gitlab: use vite and remove complex project setup
- make [demo split version](/public/demo_split.html) based on  [original demo](/public/demo_original.html) using former XG split (copied to [public](/public/split/)) to ensure previous splitting was done properly

**current state**
- [original demo](http://localhost:5173/demo_original.html)
- [original using splitted XG lib (new)](http://localhost:5173/demo_split.html) 
- [refactored version](http://localhost:5173/): previous refactoring to use React + TS instead of original HTML + plain js
- [pending decomissioning](http://localhost:5173/): sharing same base as `refactored version`, but applying live patching at runtime to attempt switching from custom XG renderer to three renderer