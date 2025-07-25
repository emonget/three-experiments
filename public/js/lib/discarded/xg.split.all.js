/**
 * Lib split index + static patching
 */

// chunks refs
import { } from "./xg.split.init";
import { } from "./xg.split.core";
import { } from "./xg.split.misc";
import { } from "./xg.split.geoms";
import { } from "./xg.split.matex";
import { } from "./xg.split.lights";
import { } from "./xg.split.anim";
import { } from "./xg.split.effects";
import { } from "./xg.split.shaders";
import { } from "./xg.split.renderers";
import { } from "./xg.split.physim";
import { } from "./xg.split.loaders";
import { } from "./xg.split.utils";
// removal
import { } from "./xg.removed"; // comment line to enable
// substitution
// import { } from "./xg.replaced"; // uncomment line to enable
import { XG } from "./XG.mod"; // main module

console.log('XG [version ' + XG.VERSION + " | build " + XG.BUILD_NUMBER + " | " + XG.BUILD_DATE + "]");

export { };
